import{i as e}from"./preload-helper-BtWQueYT.js";import{n as t}from"./iframe-BuhrePcq.js";import{a as n,i as r,n as i,o as a,r as o,t as s}from"./button-BL7KjwKd.js";import{a as c,c as l,i as u,l as d,n as f,o as p,r as m,s as h,t as g}from"./textarea-d2JY0voG.js";function _({className:e,variant:t,...n}){return(0,v.jsx)(`div`,{className:o(y({variant:t}),e),...n})}var v,y,b=e((()=>{v=t(),a(),r(),y=n(`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold transition-colors`,{variants:{variant:{default:`border-transparent bg-primary text-primary-foreground`,secondary:`border-transparent bg-secondary text-secondary-foreground`,accent:`border-transparent bg-accent text-accent-foreground`,outline:`border-border text-foreground`}},defaultVariants:{variant:`default`}}),_.__docgenInfo={description:``,methods:[],displayName:`Badge`,composes:[`VariantProps`]}})),x,S,C,w,T;e((()=>{x=t(),i(),d(),b(),u(),f(),S={title:`Design System/UI Primitives`,parameters:{layout:`centered`}},C={render:()=>(0,x.jsxs)(`div`,{className:`flex flex-wrap gap-3 p-8`,children:[(0,x.jsx)(s,{children:`Primary`}),(0,x.jsx)(s,{variant:`secondary`,children:`Secondary`}),(0,x.jsx)(s,{variant:`accent`,children:`Accent CTA`}),(0,x.jsx)(s,{variant:`outline`,children:`Outline`}),(0,x.jsx)(s,{variant:`ghost`,children:`Ghost`})]})},w={render:()=>(0,x.jsxs)(`div`,{className:`grid max-w-3xl gap-6 p-8 md:grid-cols-2`,children:[(0,x.jsxs)(c,{children:[(0,x.jsxs)(h,{children:[(0,x.jsx)(_,{variant:`outline`,children:`内容待录入`}),(0,x.jsx)(l,{children:`Reusable card`})]}),(0,x.jsx)(p,{children:(0,x.jsx)(`p`,{className:`text-sm leading-7 text-muted-foreground`,children:`Card copy is passed through props in section components and edited from content files.`})})]}),(0,x.jsx)(c,{children:(0,x.jsxs)(p,{className:`space-y-4 p-6`,children:[(0,x.jsxs)(`label`,{className:`grid gap-2`,children:[(0,x.jsx)(`span`,{className:`text-sm font-semibold`,children:`Input label`}),(0,x.jsx)(m,{placeholder:`可编辑字段`})]}),(0,x.jsxs)(`label`,{className:`grid gap-2`,children:[(0,x.jsx)(`span`,{className:`text-sm font-semibold`,children:`Textarea label`}),(0,x.jsx)(g,{placeholder:`可编辑内容`})]})]})})]})},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap gap-3 p-8">\r
      <Button>Primary</Button>\r
      <Button variant="secondary">Secondary</Button>\r
      <Button variant="accent">Accent CTA</Button>\r
      <Button variant="outline">Outline</Button>\r
      <Button variant="ghost">Ghost</Button>\r
    </div>
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => <div className="grid max-w-3xl gap-6 p-8 md:grid-cols-2">\r
      <Card>\r
        <CardHeader>\r
          <Badge variant="outline">内容待录入</Badge>\r
          <CardTitle>Reusable card</CardTitle>\r
        </CardHeader>\r
        <CardContent>\r
          <p className="text-sm leading-7 text-muted-foreground">\r
            Card copy is passed through props in section components and edited from content files.\r
          </p>\r
        </CardContent>\r
      </Card>\r
      <Card>\r
        <CardContent className="space-y-4 p-6">\r
          <label className="grid gap-2">\r
            <span className="text-sm font-semibold">Input label</span>\r
            <Input placeholder="可编辑字段" />\r
          </label>\r
          <label className="grid gap-2">\r
            <span className="text-sm font-semibold">Textarea label</span>\r
            <Textarea placeholder="可编辑内容" />\r
          </label>\r
        </CardContent>\r
      </Card>\r
    </div>
}`,...w.parameters?.docs?.source}}},T=[`Buttons`,`CardsAndForms`]}))();export{C as Buttons,w as CardsAndForms,T as __namedExportsOrder,S as default};