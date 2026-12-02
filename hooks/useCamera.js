"use client";

import { useState, useRef, useEffect, useCallback } from "react";

export function useCamera() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const [facingMode, setFacingMode] = useState("user");
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const stopStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        track.stop();
      });
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  const syncVideoStream = useCallback(async () => {
    const video = videoRef.current;
    const stream = streamRef.current;
    if (!video || !stream) return;

    if (video.srcObject !== stream) {
      video.srcObject = stream;
    }

    if (video.paused || video.readyState < 2) {
      try {
        await video.play();
      } catch {
        // Abaikan jika browser menunda play sebelum interaksi
      }
    }
  }, []);

  const startCamera = useCallback(
    async (requestedFacing = facingMode) => {
      if (typeof window === "undefined" || !navigator?.mediaDevices?.getUserMedia) {
        setStatus("error");
        setErrorMessage(
          "Camera access is not supported in this browser or requires a secure HTTPS connection."
        );
        return;
      }

      stopStream();
      setStatus("loading");
      setErrorMessage("");

      try {
        const constraints = {
          video: {
            facingMode: { ideal: requestedFacing },
            width: { ideal: 1080 },
            height: { ideal: 1440 },
          },
          audio: false,
        };

        const stream = await navigator.mediaDevices.getUserMedia(constraints);
        streamRef.current = stream;
        setFacingMode(requestedFacing);
        setStatus("ready");

        requestAnimationFrame(() => {
          syncVideoStream();
        });
      } catch (err) {
        setStatus("error");
        if (err?.name === "NotAllowedError" || err?.name === "PermissionDeniedError") {
          setErrorMessage(
            "Camera permission was denied. Please allow camera access in your browser settings to capture photos."
          );
        } else if (err?.name === "NotFoundError" || err?.name === "DevicesNotFoundError") {
          setErrorMessage("No camera device was found on this device.");
        } else {
          setErrorMessage(
            "Unable to start the camera. Check that no other app is using the camera and try again."
          );
        }
      }
    },
    [facingMode, stopStream, syncVideoStream]
  );

  const switchCamera = useCallback(() => {
    const nextFacing = facingMode === "user" ? "environment" : "user";
    startCamera(nextFacing);
  }, [facingMode, startCamera]);

  const captureFrameDataUrl = useCallback(() => {
    const video = videoRef.current;
    if (!video || video.readyState < 2) return null;

    const vw = video.videoWidth || 1080;
    const vh = video.videoHeight || 1440;
    const canvas = document.createElement("canvas");
    canvas.width = vw;
    canvas.height = vh;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    if (facingMode === "user") {
      ctx.translate(vw, 0);
      ctx.scale(-1, 1);
    }

    ctx.drawImage(video, 0, 0, vw, vh);
    return canvas.toDataURL("image/jpeg", 0.92);
  }, [facingMode]);

  useEffect(() => {
    return () => {
      stopStream();
    };
  }, [stopStream]);

  return {
    videoRef,
    facingMode,
    status,
    errorMessage,
    startCamera,
    stopStream,
    switchCamera,
    captureFrameDataUrl,
    syncVideoStream,
  };
}