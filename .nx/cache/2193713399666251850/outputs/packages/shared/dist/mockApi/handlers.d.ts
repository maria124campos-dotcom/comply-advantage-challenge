import { HttpResponse, StrictRequest, DefaultBodyType } from "msw";
export declare const casesHandler: ({ request, }: {
    request: StrictRequest<DefaultBodyType>;
}) => HttpResponse<import("msw").JsonBodyType>;
export declare const apiHandlers: import("msw").HttpHandler[];
//# sourceMappingURL=handlers.d.ts.map