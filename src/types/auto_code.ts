import type { WidgetSchema } from "@/types/widget_types";

interface CreateCodeReq {
    layouts: WidgetSchema[],
    fileName: string
}

export type { CreateCodeReq };
