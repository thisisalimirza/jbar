import { makeFormat } from "@brask/site-editor";
import { createSiteContent } from "@brask/site-editor/server";
import { editorConfig } from "@/editor.config";
import { FALLBACK } from "./fallback";

export const content = createSiteContent(editorConfig, FALLBACK);
export const fmt = makeFormat(editorConfig.timeZone);
