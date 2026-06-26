"use client";

import { useState } from "react";
import type { FormField } from "@/content";
import { Button } from "@/components/ui/button";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { formFieldLabelText, sectionIntroText } from "@/content/display-copy";
import { SectionIntro } from "./section-intro";

type ContactFormSectionProps = {
  sectionId?: string;
  title: string;
  body?: string;
  note?: string;
  fields?: FormField[];
};

export function ContactFormSection({ sectionId, title, note, fields = [] }: ContactFormSectionProps) {
  const [submitted, setSubmitted] = useState(false);
  const supportItems = ["Contact placeholder 01", "Contact placeholder 02", "Contact placeholder 03"];

  return (
    <section className="section-shell">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
        <div className="flex h-full flex-col justify-center space-y-8">
          <SectionIntro title={title} note={note} description={sectionIntroText(sectionId, title)} />
          <ImagePlaceholder ratio="wide" className="h-72 w-full lg:h-80" />
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {supportItems.map((item) => (
              <div key={item} className="rounded-sm border border-dashed border-border bg-card p-3 text-sm font-semibold">
                {item}
              </div>
            ))}
          </div>
        </div>
        <form className="h-full rounded-md border-2 bg-card p-6 shadow-none" aria-label={title}>
          <div className="grid gap-5">
            {fields.map((field) => {
              const label = formFieldLabelText(field.label);

              return (
                <label key={field.label} className="grid gap-2">
                  <span className="text-sm font-semibold">
                    {label}
                    {field.required ? <span className="text-destructive"> *</span> : null}
                  </span>
                  {field.type === "textarea" ? (
                    <Textarea placeholder={label} />
                  ) : field.type === "select" ? (
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder={label} />
                      </SelectTrigger>
                      <SelectContent>
                        {(field.options ?? []).map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  ) : (
                    <Input type={field.type} placeholder={label} />
                  )}
                </label>
              );
            })}
          </div>
          <Button type="button" className="mt-6" variant="accent" onClick={() => setSubmitted(true)}>
            Submit Enquiry
          </Button>
          {submitted ? (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/70 p-6" role="dialog" aria-modal="true" aria-label="Submission confirmation">
              <div className="w-full max-w-md border-2 bg-card p-6 shadow-soft">
                <p className="text-2xl font-semibold">Thank you placeholder</p>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">Submission confirmation placeholder text.</p>
                <Button type="button" className="mt-6" variant="accent" onClick={() => setSubmitted(false)}>
                  Close
                </Button>
              </div>
            </div>
          ) : null}
        </form>
      </div>
    </section>
  );
}
