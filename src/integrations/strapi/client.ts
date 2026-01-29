import { strapi } from "@strapi/client";
import { env } from "@/env";

export const strapiClient = strapi({
	baseURL: env.VITE_STRAPI_URL,
});

export const articles = strapiClient.collection("articles");
