import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const meta: Meta = {
  title: "Design System/UI Primitives",
  parameters: {
    layout: "centered",
  },
};

export default meta;

export const Buttons: StoryObj = {
  render: () => (
    <div className="flex flex-wrap gap-3 p-8">
      <Button>Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="accent">Accent CTA</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
    </div>
  ),
};

export const CardsAndForms: StoryObj = {
  render: () => (
    <div className="grid max-w-3xl gap-6 p-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <Badge variant="outline">内容待录入</Badge>
          <CardTitle>Reusable card</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-7 text-muted-foreground">
            Card copy is passed through props in section components and edited from content files.
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="space-y-4 p-6">
          <label className="grid gap-2">
            <span className="text-sm font-semibold">Input label</span>
            <Input placeholder="可编辑字段" />
          </label>
          <label className="grid gap-2">
            <span className="text-sm font-semibold">Textarea label</span>
            <Textarea placeholder="可编辑内容" />
          </label>
        </CardContent>
      </Card>
    </div>
  ),
};
