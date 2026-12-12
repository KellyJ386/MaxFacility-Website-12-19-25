import { Metadata } from "next";
import Image from "next/image";
import DemoForm from "@/components/DemoForm";

export const metadata: Metadata = {
  title: "Start Your Free Trial",
  description:
    "Run your rink on RinkReports free for 90 days. Tell us about your rink and pick a time to set up your account. No card needed.",
};

export default function StartTrialPage() {
  return (
    <>
      <section className="relative overflow-hidden rounded-b-[3rem] bg-gradient-to-br from-navy-700 via-navy to-navy-500 pb-20 pt-40">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-green-500/20 blur-3xl" aria-hidden="true" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Image
            src="/images/rinkreports_logo.svg"
            alt="RinkReports"
            width={360}
            height={185}
            unoptimized
            className="mx-auto mb-6 h-auto w-[200px] md:w-[260px]"
          />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Start your free 90-day trial
          </h1>
          <p className="text-xl text-grey-300">
            Tell us about your rink and pick a time to set up your account. No
            card needed.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card-soft p-8 md:p-10">
            <DemoForm intent="trial" />
          </div>
        </div>
      </section>
    </>
  );
}
