import { Suspense } from "react";
import EnquireClient from "./EnquireClient";

export const metadata = {
  title: "Make an Enquiry | Gralera Auto",
};

export default function EnquirePage() {
  return (
    <Suspense>
      <EnquireClient />
    </Suspense>
  );
}
