import type { PageSeoHeadOptions } from "../lib/pageSeoHead";
import { esPocProductHreflangAlternates } from "./esSiteChrome";

export const ES_PRODUCT_PREVIEW_PATHS = [
  "/es",
  "/es/app-mantenimiento-coche",
  "/es/historial-mantenimiento-coche",
  "/es/app-historial-mantenimiento-coche",
  "/es/registro-mantenimiento-vehiculo",
  "/es/recordatorios-mantenimiento-coche",
  "/es/compartir-historial-mantenimiento-coche",
  "/es/como-funciona-carcare-diary",
  "/es/gestion-mantenimiento-flotas",
  "/es/app-mantenimiento-flotas",
  "/es/mantenimiento-vehiculos-pequenas-empresas",
  "/es/mantenimiento-flotas-alquiler-coches",
  "/es/historial-mantenimiento-vehiculos-compraventa",
] as const;

export const ES_PRODUCT_PREVIEW_ROUTED_PATHS = ES_PRODUCT_PREVIEW_PATHS;

export const ES_PRODUCT_BREADCRUMB_TITLE: Record<(typeof ES_PRODUCT_PREVIEW_PATHS)[number], string> = {
  "/es": "CarCare Diary inicio (ES)",
  "/es/app-mantenimiento-coche": "App de mantenimiento del coche",
  "/es/historial-mantenimiento-coche": "Historial de mantenimiento",
  "/es/app-historial-mantenimiento-coche": "App de historial de revisiones",
  "/es/registro-mantenimiento-vehiculo": "Registro de mantenimiento",
  "/es/recordatorios-mantenimiento-coche": "Recordatorios de mantenimiento",
  "/es/compartir-historial-mantenimiento-coche": "Compartir el historial",
  "/es/como-funciona-carcare-diary": "Cómo funciona CarCare Diary",
  "/es/gestion-mantenimiento-flotas": "Gestión del mantenimiento de flotas",
  "/es/app-mantenimiento-flotas": "App de mantenimiento de flotas",
  "/es/mantenimiento-vehiculos-pequenas-empresas": "Vehículos de pequeñas empresas",
  "/es/mantenimiento-flotas-alquiler-coches": "Flotas de coches de alquiler",
  "/es/historial-mantenimiento-vehiculos-compraventa": "Concesionarios y compraventas",
};

export function getEsProductPreviewSeo(path: string): PageSeoHeadOptions | undefined {
  const seo = ES_PRODUCT_PREVIEW_SEO[path as keyof typeof ES_PRODUCT_PREVIEW_SEO];
  if (!seo) return undefined;
  return {
    ...seo,
    lang: "es",
    ogLocale: "es_ES",
    alternates: esPocProductHreflangAlternates(path),
  };
}

const ES_PRODUCT_PREVIEW_SEO: Record<
  (typeof ES_PRODUCT_PREVIEW_PATHS)[number],
  Omit<PageSeoHeadOptions, "lang" | "ogLocale" | "alternates">
> = {
  "/es": {
    title: "CarCare Diary - App para controlar el mantenimiento del coche",
    description:
      "Registra las revisiones de tu coche, controla el kilometraje, recibe recordatorios y comparte el historial de mantenimiento. Gratis para iPhone y Android.",
    path: "/es",
    ogType: "website",
  },
  "/es/app-mantenimiento-coche": {
    title: "App para controlar el mantenimiento del coche | CarCare Diary",
    description:
      "Lleva el control de revisiones, kilometraje, historial y recordatorios en una sola app. Organiza el mantenimiento de tu coche con CarCare Diary.",
    path: "/es/app-mantenimiento-coche",
  },
  "/es/historial-mantenimiento-coche": {
    title: "Historial de mantenimiento del coche digital | CarCare Diary",
    description:
      "Organiza revisiones, kilometraje y registros de mantenimiento de tu coche. Guarda detalles y comparte su historial desde CarCare Diary.",
    path: "/es/historial-mantenimiento-coche",
  },
  "/es/app-historial-mantenimiento-coche": {
    title: "App de historial de mantenimiento del coche | CarCare Diary",
    description:
      "Guarda el historial de revisiones de tu coche con fechas, kilometraje, recordatorios y registros para compartir desde una app móvil.",
    path: "/es/app-historial-mantenimiento-coche",
  },
  "/es/registro-mantenimiento-vehiculo": {
    title: "Registro de mantenimiento del vehículo en una app | CarCare Diary",
    description:
      "Guarda revisiones, reparaciones, kilometraje, notas y recordatorios en un registro de mantenimiento digital con CarCare Diary.",
    path: "/es/registro-mantenimiento-vehiculo",
  },
  "/es/recordatorios-mantenimiento-coche": {
    title: "App de recordatorios de mantenimiento del coche | CarCare Diary",
    description:
      "Recibe recordatorios de revisiones por fecha o kilometraje. Consulta qué mantenimiento se aproxima y qué trabajos están atrasados.",
    path: "/es/recordatorios-mantenimiento-coche",
  },
  "/es/compartir-historial-mantenimiento-coche": {
    title: "Compartir el historial de mantenimiento del coche | CarCare Diary",
    description:
      "Comparte el historial de revisiones de tu coche con compradores, familiares o talleres mediante un enlace público de CarCare Diary.",
    path: "/es/compartir-historial-mantenimiento-coche",
  },
  "/es/como-funciona-carcare-diary": {
    title: "Cómo funciona CarCare Diary - App de mantenimiento del coche",
    description:
      "Descubre cómo registrar revisiones, actualizar el kilometraje, recibir recordatorios y compartir el historial de tu coche con CarCare Diary.",
    path: "/es/como-funciona-carcare-diary",
  },
  "/es/gestion-mantenimiento-flotas": {
    title: "App para gestionar el mantenimiento de flotas | CarCare Diary",
    description:
      "Organiza revisiones, kilometraje, recordatorios e historial de los vehículos de tu flota desde una app sencilla para empresas pequeñas.",
    path: "/es/gestion-mantenimiento-flotas",
  },
  "/es/app-mantenimiento-flotas": {
    title: "App de mantenimiento de flotas: revisiones y avisos | CarCare Diary",
    description:
      "Lleva los registros de mantenimiento, kilometraje y recordatorios de una flota pequeña en una sola aplicación móvil.",
    path: "/es/app-mantenimiento-flotas",
  },
  "/es/mantenimiento-vehiculos-pequenas-empresas": {
    title: "Control de mantenimiento de vehículos de empresa | CarCare Diary",
    description:
      "Organiza las revisiones, kilómetros, recordatorios e historial de los vehículos de tu pequeña empresa desde una app sencilla.",
    path: "/es/mantenimiento-vehiculos-pequenas-empresas",
  },
  "/es/mantenimiento-flotas-alquiler-coches": {
    title: "Mantenimiento de flotas de coches de alquiler | CarCare Diary",
    description:
      "Controla revisiones, kilometraje, recordatorios e historial de cada coche de alquiler desde una app móvil sencilla.",
    path: "/es/mantenimiento-flotas-alquiler-coches",
  },
  "/es/historial-mantenimiento-vehiculos-compraventa": {
    title: "Historial de mantenimiento para compraventas de coches | CarCare Diary",
    description:
      "Organiza las revisiones de cada vehículo para concesionarios y compraventas. Guarda kilómetros, trabajos realizados y enlaces para compradores.",
    path: "/es/historial-mantenimiento-vehiculos-compraventa",
  },
};
