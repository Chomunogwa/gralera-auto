import { Suspense } from "react";
import CatalogueClient from "./CatalogueClient";

export const metadata = {
  title: "Vehicle Catalogue | Gralera Auto",
};

export default function CataloguePage() {
  return (
    <Suspense>
      <CatalogueClient />
    </Suspense>
  );
}
