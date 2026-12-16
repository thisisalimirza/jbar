"use client";

import { createStudioConfig, SiteEditorStudio } from "@brask/site-editor/studio";
import { editorConfig } from "@/editor.config";

const config = createStudioConfig(editorConfig);

export function StudioPage() {
  return <SiteEditorStudio config={config} />;
}
