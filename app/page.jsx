"use client";

import { useState, useCallback } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProgressIndicator from "@/components/layout/ProgressIndicator";
import HeroSection from "@/components/landing/HeroSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import HowItWorks from "@/components/landing/HowItWorks";
import TemplateShowcase from "@/components/landing/TemplateShowcase";
import PrivacySection from "@/components/landing/PrivacySection";
import TemplateSelector from "@/components/templates/TemplateSelector";
import CameraStudio from "@/components/camera/CameraStudio";
import PhotoEditor from "@/components/editor/PhotoEditor";
import CompletionScreen from "@/components/export/CompletionScreen";
import { getLayoutById } from "@/lib/templates";

export default function WeddingPhotoBoothPage() {
  const [stage, setStage] = useState("landing");
  const [selectedLayoutId, setSelectedLayoutId] = useState("single");
  const [selectedVariationId, setSelectedVariationId] = useState("classic-ivory");
  const [photos, setPhotos] = useState([null, null, null]);
  const [exportedResult, setExportResult] = useState(null);

  const activeLayout = getLayoutById(selectedLayoutId);

  const goToLanding = useCallback(() => {
    setStage("landing");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const goToTemplates = useCallback(() => {
    setStage("templates");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleExploreTemplates = useCallback(() => {
    setStage("landing");
    window.setTimeout(() => {
      const el = document.getElementById("template-showcase");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 60);
  }, []);

  const handleChooseFromShowcase = useCallback((layoutId, variationId) => {
    setSelectedLayoutId(layoutId);
    setSelectedVariationId(variationId);
    setStage("camera");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleCreateAnother = useCallback(() => {
    setPhotos([null, null, null]);
    setExportResult(null);
    setStage("templates");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F3ED] text-[#34302D]">
      <Header onGoHome={goToLanding} onStartBooth={goToTemplates} />

      {stage !== "landing" && (
        <ProgressIndicator
          currentStage={stage}
          onSelectStage={(nextStage) => setStage(nextStage)}
        />
      )}

      <main className="flex-1">
        {stage === "landing" && (
          <>
            <HeroSection
              onCreatePhoto={goToTemplates}
              onExploreTemplates={handleExploreTemplates}
            />
            {/* <FeaturesSection /> */}
            {/* <HowItWorks /> */}
            <TemplateShowcase onChooseCombination={handleChooseFromShowcase} />
            {/* <PrivacySection /> */}
          </>
        )}

        {stage === "templates" && (
          <TemplateSelector
            selectedLayoutId={selectedLayoutId}
            selectedVariationId={selectedVariationId}
            onSelectLayout={(id) => {
              setSelectedLayoutId(id);
              setPhotos([null, null, null]);
            }}
            onSelectVariation={setSelectedVariationId}
            onContinueToCamera={() => setStage("camera")}
          />
        )}

        {stage === "camera" && (
          <CameraStudio
            requiredCount={activeLayout.photoCount}
            photos={photos}
            onUpdatePhotos={setPhotos}
            onProceedToEditor={() => setStage("editor")}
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
            onRetakePhotos={() => setStage("camera")}
            onExportComplete={(result) => {
              setExportResult(result);
              setStage("complete");
            }}
          />
        )}

        {stage === "complete" && (
          <CompletionScreen
            exportedResult={exportedResult}
            onCreateAnother={handleCreateAnother}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
