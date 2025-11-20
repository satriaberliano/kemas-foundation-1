import Image from "next/image";

export default function Home() {
  return (
    <div className="container mx-auto py-4">
      <div className="p-4 space-y-4">
        <h1 className="font-bold text-2xl">Halaman Produk</h1>
        <h2 className="font-semibold">Daftar Produk</h2>
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 100 }).map((_, index) => (
            <div key={index} className="border border-black/20 rounded-sm p-2">
              <h3 className="font-medium border-b border-black/20">
                Produk {index + 1}
              </h3>
              <p className="text-sm">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto
                sint consequuntur, sunt debitis ipsum iste, maxime impedit
                tempora nobis praesentium atque beatae, cupiditate saepe
                voluptatem assumenda aut corporis corrupti distinctio?
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
