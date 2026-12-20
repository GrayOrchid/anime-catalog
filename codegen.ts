import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  schema: "https://graphql.anilist.co",
  documents: ["src/graphql/**/*.graphql"],
  generates: {
    "src/generated/graphql.ts": {
      plugins: ["typescript", "typescript-operations"],
      config: { enumsAsTypes: true, avoidOptionals: false },
    },
    "src/generated/": {
      preset: "client",
      presetConfig: { fragmentMasking: false },
    },
  },
};

export default config;
