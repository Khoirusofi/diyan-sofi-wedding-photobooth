"use client";

import { useState, useCallback } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProgressIndicator from "@/components/layout/ProgressIndicator";
import TemplateSelector from "@/components/templates/TemplateSelector";
import CameraStudio from "@/components/camera/CameraStudio";
import PhotoEditor from "@/components/editor/PhotoEditor";
import { getLayoutById } from "@/lib/templates";

export default function WeddingPhotoBoothPage() {
  const [stage, setStage] = useState("templates");
  const [selectedLayoutId, setSelectedLayoutId] = useState("single");
  const [selectedVariationId, setSelectedVariationId] = useState("classic-ivory");
  const [photos, setPhotos] = useState([null, null, null]);

  const activeLayout = getLayoutById(selectedLayoutId);

  const goToTemplates = useCallback(() => {
    setStage("templates");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const goToCamera = useCallback(() => {
    setStage("camera");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const goToEditor = useCallback(() => {
    setStage("editor");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F3ED] text-[#34302D]">
      <Header
        onGoHome={goToTemplates}
        onStartBooth={goToTemplates}
        isEditing={stage === "editor"}
      />

      <ProgressIndicator
        currentStage={stage}
        onSelectStage={(nextStage) => setStage(nextStage)}
      />

      <main className="flex-1">
        {stage === "templates" && (
          <TemplateSelector
            selectedLayoutId={selectedLayoutId}
            selectedVariationId={selectedVariationId}
            onSelectLayout={(id) => {
              setSelectedLayoutId(id);
              setPhotos([null, null, null]);
            }}
            onSelectVariation={setSelectedVariationId}
            onContinueToCamera={goToCamera}
          />
        )}

        {stage === "camera" && (
          <CameraStudio
            requiredCount={activeLayout.photoCount}
            photos={photos}
            onUpdatePhotos={setPhotos}
            onProceedToEditor={goToEditor}
          />
        )}

        {stage === "editor" && (
          <PhotoEditor
            layoutId={selectedLayoutId}
            variationId={selectedVariationId}
            photos={photos}
            onChangeLayout={setSelectedLayoutId}
            onChangeVariation={setSelectedVariationId}
            onUpdatePhotos={setPhotos}
            onRetakePhotos={goToCamera}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}