import { Suspense } from "react";
import Steps from "@/components/Steps";
import Confirmation from "@/components/Confirmation";

export const metadata = { title: "Confirmed · Splash Swim Club" };

export default function ConfirmPage() {
  return (
    <>
      <Steps current={3} />
      <Suspense fallback={<p>Loading…</p>}>
        <Confirmation />
      </Suspense>
    </>
  );
}
