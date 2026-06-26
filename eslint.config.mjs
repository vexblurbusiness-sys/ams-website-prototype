import next from "eslint-config-next";

const config = [
  {
    ignores: ["storybook-static/**", ".next/**", "node_modules/**", "out/**"],
  },
  ...next,
];

export default config;
