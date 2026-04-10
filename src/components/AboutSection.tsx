import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Heart, GraduationCap, MapPin, Quote, Sparkles } from 'lucide-react';

const bioData = [
  {
    id: 1,
    icon: <Calendar className="w-8 h-8 text-primary" />,
    title: "Tanggal Lahir",
    content: "Saya lahir pada tanggal 20 Maret 2010 di Kota Banda Aceh. Tanggal ini menjadi awal dari setiap mimpi saya.",
    tag: "Birth Date"
  },
  {
    id: 2,
    icon: <GraduationCap className="w-8 h-8 text-primary" />,
    title: "Pendidikan",
    content: "Siswa MAN 1 Banda Aceh, kelas X-4. Berusaha belajar giat demi masa depan dan membahagiakan orang tua.",
    tag: "Education"
  },
  {
    id: 3,
    icon: <Heart className="w-8 h-8 text-primary" />,
    title: "Hobi",
    content: "Bermain sepak bola bersama teman-teman adalah cara terbaik saya untuk tetap aktif dan bahagia.",
    tag: "Personal"
  },
  {
    id: 4,
    icon: <MapPin className="w-8 h-8 text-primary" />,
    title: "Lokasi",
    content: "Tinggal dan tumbuh besar di kehangatan kota Banda Aceh yang penuh dengan sejarah.",
    tag: "Location"
  }
];

export default function BiographySection() {
  const [cards, setCards] = useState(bioData);

  const moveToEnd = (fromIndex) => {
    const newCards = [...cards];
    const item = newCards.splice(fromIndex, 1)[0];
    newCards.push(item);
    setCards(newCards);
  };

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Grid Container: Motivasi Kiri, Kartu Kanan */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-16 lg:gap-24 max-w-6xl mx-auto">
          
          {/* SISI KIRI: MOTIVASI */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left order-2 lg:order-1"
          >
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-6">
              <Sparkles className="h-6 w-6 text-primary animate-pulse" />
              <span className="text-primary font-bold text-sm tracking-[0.3em] uppercase">
                My Motivation
              </span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 leading-tight">
              "Pendidikan adalah tiket <span className="text-gradient">masa depan</span>, keringat hari ini adalah senyuman orang tua nanti."
            </h2>
            
            <p className="text-muted-foreground text-lg mb-8 max-w-lg leading-relaxed italic border-l-4 border-primary/20 pl-4 lg:ml-0 mx-auto lg:mx-0">
              Setiap baris kode yang saya tulis dan setiap pelajaran yang saya serap di MAN 1 Banda Aceh adalah langkah kecil menuju mimpi besar saya.
            </p>

            <button 
              onClick={() => moveToEnd(0)}
              className="px-8 py-4 rounded-full glass hover:bg-primary hover:text-white transition-all text-xs font-bold uppercase tracking-widest shadow-glow"
            >
              Jelajahi Kartu Biografi
            </button>
          </motion.div>

          {/* SISI KANAN: TUMPUKAN KARTU */}
          <div className="flex-1 relative w-[300px] h-[400px] md:w-[380px] md:h-[460px] order-1 lg:order-2">
            <AnimatePresence>
              {cards.map((card, index) => {
                const isFirst = index === 0;
                return (
                  <motion.div
                    key={card.id}
                    animate={{
                      scale: 1 - index * 0.06,
                      y: index * -15,
                      x: index * 10, // Sedikit geser ke kanan untuk efek 3D
                      zIndex: bioData.length - index,
                      opacity: 1 - index * 0.25,
                    }}
                    drag={isFirst ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    onDragEnd={(_, info) => {
                      if (Math.abs(info.offset.x) > 100) moveToEnd(index);
                    }}
                    whileDrag={{ scale: 1.05 }}
                    className="absolute inset-0 rounded-[35px] glass p-8 md:p-10 border border-white/10 shadow-glow flex flex-col items-center justify-center text-center bg-card/90 backdrop-blur-3xl"
                    style={{ cursor: isFirst ? 'grab' : 'auto' }}
                  >
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 border border-primary/20">
                      {card.icon}
                    </div>

                    <span className="text-primary font-bold tracking-widest uppercase text-[10px] mb-2 block">
                      {card.tag}
                    </span>

                    <h3 className="text-2xl font-bold mb-4 font-display">
                      {card.title}
                    </h3>

                    <p className="text-muted-foreground leading-relaxed italic text-sm md:text-base">
                      "{card.content}"
                    </p>

                    {isFirst && (
                      <motion.div 
                        animate={{ x: [0, 5, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="absolute bottom-6 text-[10px] text-primary/50 font-bold uppercase tracking-widest"
                      >
                        ← Geser ke samping →
                      </motion.div>
                    )}
                    <Quote className="absolute top-6 left-8 w-12 h-12 text-primary/5 -z-10" />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

        </div>
      </div>

      {/* Dekorasi Cahaya Latar */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-primary/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-accent/10 rounded-full blur-[120px] -z-10" />
    </section>
  );
}