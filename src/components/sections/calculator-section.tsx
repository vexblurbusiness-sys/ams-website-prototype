"use client";

import type { Cta } from "@/content";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { calculatorDisclaimerText, calculatorLabelText, calculatorResultText, sectionIntroText } from "@/content/display-copy";
import { SectionIntro } from "./section-intro";

type CalculatorSectionProps = {
  sectionId?: string;
  title: string;
  body?: string;
  note?: string;
  items?: string[];
  cta?: Cta;
};

export function CalculatorSection({ sectionId, title, note, items = [] }: CalculatorSectionProps) {
  const calculators = items.length ? items : ["Calculator"];

  return (
    <section className="section-shell">
      <div className="space-y-10">
        <SectionIntro title={title} note={note} description={sectionIntroText(sectionId, title)} />
        <div className="space-y-8">
          {calculators.map((item, index) => {
            const label = calculatorLabelText(item);
            const resultText = calculatorResultText(label);

            return (
              <div key={`${item}-${index}`} className="border-t-2 pt-8">
                <div className="mb-5 flex items-center justify-between gap-4">
                  <h3 className="text-2xl font-semibold">{label}</h3>
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Calculator {index + 1}</span>
                </div>
                <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
                  <Card className="border-2 shadow-none">
                    <CardHeader>
                      <CardTitle>Input placeholder</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <label className="block space-y-2">
                        <span className="text-sm font-semibold">Input placeholder 01</span>
                        <Input />
                      </label>
                      <label className="block space-y-2">
                        <span className="text-sm font-semibold">Input placeholder 02</span>
                        <Input />
                      </label>
                      <label className="block space-y-2">
                        <span className="text-sm font-semibold">Input placeholder 03</span>
                        <Input />
                      </label>
                      <Button type="button" variant="secondary">
                        Calculate
                      </Button>
                    </CardContent>
                  </Card>
                  <Card className="border-2 shadow-none">
                    <CardHeader>
                      <CardTitle>Result placeholder</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-5">
                      <div className="rounded-sm border-2 border-dashed border-border bg-muted p-6">
                        <p className="text-sm font-semibold text-muted-foreground">Output placeholder</p>
                        <p className="mt-3 text-2xl font-semibold text-foreground">{resultText[0]}</p>
                      </div>
                      <div className="space-y-2 text-sm leading-6 text-muted-foreground">
                        <p>{resultText[1]}</p>
                        <p>{resultText[2]}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            );
          })}
        </div>
        <div className="border-l-4 border-foreground bg-muted p-5">
          <p className="text-sm font-semibold">Calculator Disclaimer</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{calculatorDisclaimerText()}</p>
        </div>
      </div>
    </section>
  );
}
