import { defineQuery } from "next-sanity";

export const POSTS_QUERY = defineQuery(/* groq */ `
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
    _id,
    title,
    "slug": string::split(slug.current, " ")[0],
    publishedAt,
    "excerpt": pt::text(body),
    "categories": categories[]->title
  }
`);

export const POST_QUERY = defineQuery(/* groq */ `
  *[_type == "post" && string::split(slug.current, " ")[0] == $slug][0] {
    _id,
    title,
    metaTitle,
    metaDescription,
    "slug": string::split(slug.current, " ")[0],
    publishedAt,
    "excerpt": pt::text(body),
    author->{name},
    "categories": categories[]->{_id, title},
    mainImage {
      ...,
      asset->{_id, metadata{dimensions{width, height}}}
    },
    body[] {
      ...,
      _type == "image" => {
        "asset": asset->{_id, metadata{dimensions{width, height}}}
      }
    }
  }
`);