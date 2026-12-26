/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "fragment AnimeCard on Media {\n  id\n  title {\n    romaji\n    english\n  }\n  coverImage {\n    large\n  }\n  episodes\n  status\n  studios {\n    nodes {\n      name\n    }\n  }\n  genres\n}": typeof types.AnimeCardFragmentDoc,
    "query AnimeDetails($id: Int!) {\n  Media(id: $id, type: ANIME) {\n    ...AnimeCard\n    description\n    bannerImage\n    trailer {\n      id\n      site\n      thumbnail\n    }\n  }\n}": typeof types.AnimeDetailsDocument,
    "query Catalog($page: Int!, $perPage: Int!, $search: String, $format: MediaFormat, $status: MediaStatus, $genre: String) {\n  Page(page: $page, perPage: $perPage) {\n    pageInfo {\n      hasNextPage\n      currentPage\n    }\n    media(\n      type: ANIME\n      sort: SCORE_DESC\n      search: $search\n      format: $format\n      status: $status\n      genre: $genre\n    ) {\n      ...AnimeCard\n    }\n  }\n}": typeof types.CatalogDocument,
};
const documents: Documents = {
    "fragment AnimeCard on Media {\n  id\n  title {\n    romaji\n    english\n  }\n  coverImage {\n    large\n  }\n  episodes\n  status\n  studios {\n    nodes {\n      name\n    }\n  }\n  genres\n}": types.AnimeCardFragmentDoc,
    "query AnimeDetails($id: Int!) {\n  Media(id: $id, type: ANIME) {\n    ...AnimeCard\n    description\n    bannerImage\n    trailer {\n      id\n      site\n      thumbnail\n    }\n  }\n}": types.AnimeDetailsDocument,
    "query Catalog($page: Int!, $perPage: Int!, $search: String, $format: MediaFormat, $status: MediaStatus, $genre: String) {\n  Page(page: $page, perPage: $perPage) {\n    pageInfo {\n      hasNextPage\n      currentPage\n    }\n    media(\n      type: ANIME\n      sort: SCORE_DESC\n      search: $search\n      format: $format\n      status: $status\n      genre: $genre\n    ) {\n      ...AnimeCard\n    }\n  }\n}": types.CatalogDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "fragment AnimeCard on Media {\n  id\n  title {\n    romaji\n    english\n  }\n  coverImage {\n    large\n  }\n  episodes\n  status\n  studios {\n    nodes {\n      name\n    }\n  }\n  genres\n}"): (typeof documents)["fragment AnimeCard on Media {\n  id\n  title {\n    romaji\n    english\n  }\n  coverImage {\n    large\n  }\n  episodes\n  status\n  studios {\n    nodes {\n      name\n    }\n  }\n  genres\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query AnimeDetails($id: Int!) {\n  Media(id: $id, type: ANIME) {\n    ...AnimeCard\n    description\n    bannerImage\n    trailer {\n      id\n      site\n      thumbnail\n    }\n  }\n}"): (typeof documents)["query AnimeDetails($id: Int!) {\n  Media(id: $id, type: ANIME) {\n    ...AnimeCard\n    description\n    bannerImage\n    trailer {\n      id\n      site\n      thumbnail\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query Catalog($page: Int!, $perPage: Int!, $search: String, $format: MediaFormat, $status: MediaStatus, $genre: String) {\n  Page(page: $page, perPage: $perPage) {\n    pageInfo {\n      hasNextPage\n      currentPage\n    }\n    media(\n      type: ANIME\n      sort: SCORE_DESC\n      search: $search\n      format: $format\n      status: $status\n      genre: $genre\n    ) {\n      ...AnimeCard\n    }\n  }\n}"): (typeof documents)["query Catalog($page: Int!, $perPage: Int!, $search: String, $format: MediaFormat, $status: MediaStatus, $genre: String) {\n  Page(page: $page, perPage: $perPage) {\n    pageInfo {\n      hasNextPage\n      currentPage\n    }\n    media(\n      type: ANIME\n      sort: SCORE_DESC\n      search: $search\n      format: $format\n      status: $status\n      genre: $genre\n    ) {\n      ...AnimeCard\n    }\n  }\n}"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;