"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  Camera,
  SwitchCamera,
  RotateCcw,
  ArrowRight,
  ShieldAlert,
  Timer,
  Upload,
} from "lucide-react";
import { useCamera } from "@/hooks/useCamera";
import { useCountdown } from "@/hooks/useCountdown";
import { WEDDING_BRANDING } from "@/lib/weddingConfig";

const COUNTDOWN_OPTIONS = [0, 3, 5, 10];
const SHUTTER_WORDS = ["Kudaaaaaaa", "Cissssssss", "Gaya bebassss"];

export default function CameraStudio({
  requiredCount,
  photos,
  onUpdatePhotos,
  onProceedToEditor,
}) {
  const {
    videoRef,
    facingMode,
    status,
    errorMessage,
    startCamera,
    stopStream,
    switchCamera,
    captureFrameDataUrl,
    syncVideoStream,
  } = useCamera();

  const galleryInputRef = useRef(null);

  const [sourceMode, setSourceMode] = useState(null);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [shutterWord, setShutterWord] = useState(SHUTTER_WORDS[0]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [flashActive, setFlashActive] = useState(false);
  const [reviewingShot, setReviewingShot] = useState(false);

  const handleCaptureNow = useCallback(() => {
    const dataUrl = captureFrameDataUrl();
    if (!dataUrl) return;

    setFlashActive(true);
    window.setTimeout(() => setFlashActive(false), 300);

    const next = [...photos];
    next[activeIndex] = dataUrl;
    onUpdatePhotos(next);
    setReviewingShot(true);
  }, [captureFrameDataUrl, photos, activeIndex, onUpdatePhotos]);

  const { secondsLeft, isRunning, start: startCountdown, cancel: cancelCountdown } =
    useCountdown(handleCaptureNow);

  useEffect(() => {
    if (activeIndex >= requiredCount) {
      setActiveIndex(Math.max(0, requiredCount - 1));
    }
  }, [activeIndex, requiredCount]);

  useEffect(() => {
    if (sourceMode === "camera" && status === "ready" && !reviewingShot) {
      syncVideoStream();
    }
  }, [sourceMode, status, reviewingShot, activeIndex, syncVideoStream]);

  const handleSelectCameraMode = () => {
    cancelCountdown();
    setSourceMode("camera");
    startCamera("user");
  };

  const handleSelectUploadMode = () => {
    cancelCountdown();
    stopStream();
    setSourceMode("upload");
    setReviewingShot(false);
    galleryInputRef.current?.click();
  };

  const triggerCapture = () => {
    if (status !== "ready" || isRunning) return;
    if (timerSeconds === 0) {
      handleCaptureNow();
    } else {
      const randomWord =
        SHUTTER_WORDS[Math.floor(Math.random() * SHUTTER_WORDS.length)];
      setShutterWord(randomWord);
      startCountdown(timerSeconds);
    }
  };

  const handleRetake = () => {
    cancelCountdown();
    setReviewingShot(false);
    const next = [...photos];
    next[activeIndex] = null;
    onUpdatePhotos(next);
  };

  const handleNextStep = () => {
    setReviewingShot(false);
    if (activeIndex + 1 < requiredCount) {
      setActiveIndex((prev) => prev + 1);
    } else {
      onProceedToEditor();
    }
  };

  const handleFileFallback = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return;

      const next = [...photos];
      next[activeIndex] = reader.result;
      onUpdatePhotos(next);

      const nextEmptyIndex = next
        .slice(0, requiredCount)
        .findIndex((item, idx) => idx > activeIndex && !item);

      if (nextEmptyIndex !== -1) {
        setActiveIndex(nextEmptyIndex);
        setReviewingShot(false);
      } else {
        const firstEmptyOverall = next
          .slice(0, requiredCount)
          .findIndex((item) => !item);

        if (firstEmptyOverall !== -1) {
          setActiveIndex(firstEmptyOverall);
          setReviewingShot(false);
        } else {
          onProceedToEditor();
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const capturedCount = photos.slice(0, requiredCount).filter(Boolean).length;
  const currentPhoto = photos[activeIndex];
  const isShowingReviewPhoto = reviewingShot && Boolean(currentPhoto);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <input
        ref={galleryInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileFallback}
        className="hidden"
      />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#756453]">
            Step 2
            {/* Step 2 · Photo {activeIndex + 1} of {requiredCount} */}
          </p>
          <h1 className="font-editorial mt-1 text-2xl text-[#34302D] sm:text-3xl">
            Capture Your Wedding Moments
          </h1>
        </div>

        <div className="flex items-center gap-2">
          {sourceMode !== null && (
            <button
              type="button"
              onClick={() => {
                cancelCountdown();
                stopStream();
                setReviewingShot(false);
                setSourceMode(null);
              }}
              className="rounded-full border border-[#34302D] bg-[#F7F3ED] px-3.5 py-1 text-xs font-medium text-[#34302D] hover:bg-[#E8DED0]"
            >
              Change Option
            </button>
          )}
          <span className="rounded-full bg-[#E8DED0] px-3.5 py-1 text-xs font-medium text-[#34302D]">
            {capturedCount} / {requiredCount} Captured
          </span>
        </div>
      </div>

      {sourceMode === null && (
        <div className="rounded-2xl border border-[#E8DED0] bg-[#F1EADF] p-6">
          <p className="mx-auto max-w-2xl text-center text-sm leading-relaxed text-[#756453]">
            {WEDDING_BRANDING.privacyNotice}
          </p>
          {/* <p className="mt-2 text-center text-xs font-medium text-[#34302D]">
            Choose how to add Photo {activeIndex + 1}:
          </p> */}

          <div className="mx-auto mt-5 grid max-w-xl gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleSelectCameraMode}
              className="flex flex-col items-start rounded-xl border border-[#E8DED0] bg-[#FAF8F5] p-5 text-left transition hover:border-[#B59A70] hover:bg-[#F7F3ED]"
            >
              <Camera className="mb-2.5 h-5 w-5 text-[#34302D]" />
              <span className="font-medium text-sm text-[#34302D]">
                Use Camera
              </span>
              <span className="mt-1 text-xs leading-relaxed text-[#756453]">
                Open the camera and take a photo directly.
              </span>
            </button>

            <button
              type="button"
              onClick={handleSelectUploadMode}
              className="flex flex-col items-start rounded-xl border border-[#E8DED0] bg-[#FAF8F5] p-5 text-left transition hover:border-[#B59A70] hover:bg-[#F7F3ED]"
            >
              <Upload className="mb-2.5 h-5 w-5 text-[#34302D]" />
              <span className="font-medium text-sm text-[#34302D]">
                Upload from Gallery
              </span>
              <span className="mt-1 text-xs leading-relaxed text-[#756453]">
                Pick an existing photo from your device.
              </span>
            </button>
          </div>
        </div>
      )}

      {sourceMode === "upload" && (
        <div className="mx-auto max-w-md space-y-4">
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#E8DED0] bg-[#F1EADF]">
            {currentPhoto ? (
              <img
                src={currentPhoto}
                alt={`Uploaded photo ${activeIndex + 1}`}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                <Upload className="mb-2 h-7 w-7 text-[#756453]" />
                <p className="text-xs font-medium text-[#34302D]">
                  No photo selected for slot #{activeIndex + 1} yet.
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => galleryInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-full bg-[#34302D] px-5 py-2.5 text-xs font-medium text-[#F7F3ED] hover:bg-[#756453]"
            >
              <Upload className="h-3.5 w-3.5 text-[#B59A70]" />
              <span>
                {currentPhoto
                  ? `Replace Photo ${activeIndex + 1}`
                  : `Choose Photo ${activeIndex + 1}`}
              </span>
            </button>

            {currentPhoto && (
              <button
                type="button"
                onClick={handleNextStep}
                className="inline-flex items-center gap-2 rounded-full border border-[#34302D] bg-[#F7F3ED] px-5 py-2.5 text-xs font-medium text-[#34302D] hover:bg-[#E8DED0]"
              >
                <span>
                  {activeIndex + 1 < requiredCount
                    ? "Next Photo"
                    : "Edit Composition"}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      )}

      {sourceMode === "camera" && (
        <>
          {status === "error" && (
            <div className="mb-6 rounded-2xl border border-[#B59A70] bg-[#F1EADF] p-6">
              <div className="flex items-start gap-3">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#756453]" />
                <div>
                  <h2 className="text-sm font-medium text-[#34302D]">
                    Camera Unavailable
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#756453]">
                    {errorMessage}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => startCamera(facingMode)}
                      className="rounded-full bg-[#34302D] px-4 py-2 text-xs font-medium text-[#F7F3ED]"
                    >
                      Retry Camera
                    </button>
                    <button
                      type="button"
                      onClick={handleSelectUploadMode}
                      className="inline-flex items-center gap-2 rounded-full border border-[#34302D] px-4 py-2 text-xs font-medium text-[#34302D]"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      <span>Upload Photo Instead</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="relative mx-auto aspect-[3/4] max-w-md overflow-hidden rounded-2xl border border-[#E8DED0] bg-[#34302D]">
            <video
              ref={videoRef}
              playsInline
              muted
              autoPlay
              className={`h-full w-full object-cover ${
                facingMode === "user" ? "-scale-x-100" : ""
              } ${
                isShowingReviewPhoto ? "invisible pointer-events-none" : "visible"
              }`}
            />

            {isShowingReviewPhoto && (
              <img
                src={currentPhoto}
                alt={`Captured photo ${activeIndex + 1}`}
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}

            {status === "loading" && (
              <div className="absolute inset-0 flex items-center justify-center bg-[#34302D]/80 text-xs font-medium text-[#F7F3ED]">
                Starting camera…
              </div>
            )}

            {isRunning && secondsLeft !== null && (
              <div className="absolute inset-0 flex items-center justify-center bg-[#34302D]/45 px-4 text-center">
                {secondsLeft > 0 ? (
                  <span className="font-serif-display text-7xl font-semibold text-[#F7F3ED]">
                    {secondsLeft}
                  </span>
                ) : (
                  <span className="font-serif-display text-5xl font-semibold italic text-[#F7F3ED] sm:text-6xl">
                    {shutterWord}
                  </span>
                )}
              </div>
            )}

            {flashActive && (
              <div className="pointer-events-none absolute inset-0 bg-[#F7F3ED] animate-shutter-flash" />
            )}
          </div>

          <div className="mx-auto mt-5 max-w-md space-y-4">
            {isShowingReviewPhoto ? (
              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleRetake}
                  className="inline-flex items-center gap-2 rounded-full border border-[#34302D] bg-[#F7F3ED] px-5 py-3 text-xs font-medium text-[#34302D] hover:bg-[#E8DED0]"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Retake Photo {activeIndex + 1}</span>
                </button>
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="inline-flex items-center gap-2 rounded-full bg-[#34302D] px-6 py-3 text-xs font-medium text-[#F7F3ED] hover:bg-[#756453]"
                >
                  <span>
                    {activeIndex + 1 < requiredCount
                      ? "Next Photo"
                      : "Edit Composition"}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-center gap-2">
                  <Timer className="h-4 w-4 text-[#756453]" />
                  <span className="text-xs text-[#756453]">Timer:</span>
                  {COUNTDOWN_OPTIONS.map((sec) => (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => setTimerSeconds(sec)}
                      className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                        timerSeconds === sec
                          ? "bg-[#34302D] text-[#F7F3ED]"
                          : "bg-[#E8DED0] text-[#34302D] hover:bg-[#B9AA98]/40"
                      }`}
                    >
                      {sec === 0 ? "Off" : `${sec}s`}
                    </button>
                  ))}
                </div>

                <div className="flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={switchCamera}
                    disabled={status !== "ready" || isRunning}
                    aria-label="Switch camera"
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#B59A70] bg-[#F1EADF] text-[#34302D] transition hover:bg-[#E8DED0] disabled:opacity-40"
                  >
                    <SwitchCamera className="h-5 w-5" />
                  </button>

                  <button
                    type="button"
                    onClick={isRunning ? cancelCountdown : triggerCapture}
                    disabled={status !== "ready" && !isRunning}
                    className="rounded-full bg-[#34302D] px-8 py-3.5 text-sm font-medium text-[#F7F3ED] shadow-sm transition hover:bg-[#756453] disabled:opacity-40"
                  >
                    {isRunning
                      ? "Cancel Timer"
                      : `Capture Photo ${activeIndex + 1}`}
                  </button>
                </div>
              </>
            )}
          </div>
        </>
      )}

      {sourceMode !== null && (
        <div className="mx-auto mt-4 max-w-md space-y-4">
          <div className="grid grid-cols-3 gap-2.5 pt-1">
            {Array.from({ length: requiredCount }).map((_, idx) => {
              const thumb = photos[idx];
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    cancelCountdown();
                    setActiveIndex(idx);
                    setReviewingShot(
                      sourceMode === "camera" ? Boolean(photos[idx]) : false
                    );
                  }}
                  className={`relative aspect-[3/4] overflow-hidden rounded-xl border transition ${
                    isSelected
                      ? "border-[#34302D] ring-2 ring-[#34302D]"
                      : "border-[#E8DED0]"
                  }`}
                >
                  {thumb ? (
                    <img
                      src={thumb}
                      alt={`Slot ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#F1EADF] text-xs text-[#756453]">
                      #{idx + 1}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {capturedCount === requiredCount && (
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={onProceedToEditor}
                className="inline-flex items-center gap-2 rounded-full bg-[#B59A70] px-6 py-3 text-xs font-semibold text-[#34302D] transition hover:opacity-90"
              >
                <span>Continue to Photo Editor</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}