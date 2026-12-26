import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  // Keep code generation reproducible when AniList is unreachable from the
  // development environment. This SDL contains the API surface used here.
  schema: "schema/anilist.graphql",
  documents: ["src/graphql/operations/**/*.graphql"],
  generates: {
    "src/generated/": {
      preset: "client",
      presetConfig: { fragmentMasking: false },
      config: { enumsAsTypes: true, avoidOptionals: false },
    },
  },
};

export default config;
