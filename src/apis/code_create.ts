import type { CreateCodeReq } from '@/types/auto_code';
import type { CodeGreateDataReq, WidgetSchema } from '@/types/widget_types';
import { api } from '@/utils/axios';
import { serializeStyles } from '@/utils/style';

export function createVue(fileName: string, data: WidgetSchema[]) {
    let layouts: CodeGreateDataReq[] = data.map(item => {
        return {
            id: item.id,
            Base: item.Base,
            plcAddr: item.plcAddr,
            styles: serializeStyles(item.styles),
            customProps: item.customProps
        }
    })

    let pData: CreateCodeReq = {
        layouts: layouts,
        fileName
    }
    return api({
        url: 'hmi/vue',
        method: 'post',
        data: pData,
    })
}


