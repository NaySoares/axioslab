'use client'

import { useEffect, useState } from "react";
import MarkdownReader from "@/src/components/Reader/MarkdownReader";
import { getPostURLBySlug } from "@/src/utils/post";
import { useParams } from 'next/navigation'

export default function ReaderView() {
  const [content, setContent] = useState("Post não encontrado.");
  const params = useParams<{ slug: string }>()

  useEffect(() => {
    const urlPost = getPostURLBySlug(params.slug);

    if (urlPost === "not-found") {
      return;
    }

    fetch(urlPost)
      .then(res => {
        return res.text();
      })
      .then(text => {
        setContent(text);
      })
      .catch(err => {
        console.error(err);
        setContent("Erro ao carregar o conteúdo do post.");
      });
  }, [params]);

  return (
    <>
      <MarkdownReader content={content} />
    </>
  );
}