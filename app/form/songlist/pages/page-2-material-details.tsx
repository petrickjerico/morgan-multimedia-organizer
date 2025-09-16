import { H3Text, MutedText } from '@/components/typography';
import React from "react";

export default function SonglistMaterialDetailsFormPage() {
  return (
    <div className="flex flex-col">
      <div className="flex flex-col items-left text-left">
        <H3Text>Bahan</H3Text>
        <MutedText>Masukkan informasi mengenai bahan dan tambahkan media</MutedText>
      </div>
    </div>
  );
};
