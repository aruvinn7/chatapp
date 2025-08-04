import React from "react";
import { Timeline } from "./ui/timeline";

const MemoryGallery = () => {
  const memoryData = [
    {
      title: "29 September 2024",
      content: (
        <p className="text-gray-700">
          First time kita foto bareng berdua WKWKWKWK eh engga deh pertama kali itu pas zoom increase
        </p>
      ),
      images: ["/memories/1.jpg"] // Hanya 1 gambar, tapi akan ditampilkan dalam grid 2x2
    },
    {
      title: "Oktober 2024",
      content: (
        <p className="text-gray-700">
          Kenangan manis bersama yang tak terlupakan
        </p>
      ),
      images: ["/memories/2.jpg", "/memories/3.jpg"] // 2 gambar dalam grid
    },
    {
      title: "November 2024", 
      content: (
        <p className="text-gray-700">
          Momen spesial yang penuh dengan kebahagiaan
        </p>
      ),
      images: ["/memories/4.jpg", "/memories/5.jpg", "/memories/6.jpg"] // 3 gambar
    },
    {
      title: "Desember 2024",
      content: (
        <p className="text-gray-700">
          Akhir tahun yang sempurna bersama orang tersayang
        </p>
      ),
      images: ["/memories/7.jpg", "/memories/8.jpg", "/memories/9.jpg", "/memories/10.jpg"] // 4 gambar penuh
    },
    {
      title: "Kenangan Indah Lainnya",
      content: (
        <p className="text-gray-700">
          Setiap momen bersama adalah kenangan yang berharga
        </p>
      ),
      // Tidak ada gambar - hanya akan menampilkan placeholder grid
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50">
      <div className="py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            💕 Galeri Memori Kita 💕
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Kumpulan momen-momen berharga yang kita lalui bersama
          </p>
        </div>
        <Timeline data={memoryData} />
      </div>
    </div>
  );
};

export default MemoryGallery;