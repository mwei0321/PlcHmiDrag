import type { CreateCodeReq } from "@/types/auto_code";
import { api } from '@/utils/axios';

export function createVue(data: CreateCodeReq) {
    return api({
        url: 'hmi/vue',
        method: 'post',
        data,
    })
}


