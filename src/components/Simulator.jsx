import { useState } from "react";

const materials = [
  {
    id: 1,
    title: "Hardware",
    icon: "🖥",
    color: "#3b82f6",
    description:
      "Hardware adalah seluruh perangkat fisik komputer yang dapat dilihat dan disentuh secara langsung. Hardware berfungsi sebagai media untuk menjalankan seluruh proses komputasi.",
    functions: [
      "Menerima data dari pengguna",
      "Memproses data",
      "Menyimpan data",
      "Menampilkan informasi"
    ],
    examples: [
      "Processor (CPU)",
      "RAM",
      "Motherboard",
      "SSD / HDD",
      "Monitor",
      "Keyboard",
      "Mouse"
    ]
  },

  {
    id: 2,
    title: "Software",
    icon: "💾",
    color: "#22c55e",
    description:
      "Software merupakan kumpulan program yang mengatur cara kerja komputer sehingga perangkat keras dapat digunakan untuk menjalankan berbagai tugas.",
    functions: [
      "Mengontrol hardware",
      "Menjalankan aplikasi",
      "Mengelola file",
      "Menyediakan antarmuka pengguna"
    ],
    examples: [
      "Windows",
      "Linux",
      "Microsoft Office",
      "Google Chrome",
      "Visual Studio Code"
    ]
  },

  {
    id: 3,
    title: "Brainware",
    icon: "👤",
    color: "#a855f7",
    description:
      "Brainware adalah manusia yang menggunakan, mengelola, maupun mengembangkan sistem komputer.",
    functions: [
      "Mengoperasikan komputer",
      "Mengelola data",
      "Membuat program",
      "Melakukan pemeliharaan sistem"
    ],
    examples: [
      "Programmer",
      "Administrator",
      "Operator",
      "Guru",
      "Siswa"
    ]
  },

  {
    id: 4,
    title: "Input",
    icon: "⌨️",
    color: "#06b6d4",
    description:
      "Perangkat input digunakan untuk memasukkan data atau perintah ke dalam komputer.",
    functions: [
      "Mengirim data",
      "Memberikan perintah",
      "Memasukkan karakter",
      "Mengirim sinyal"
    ],
    examples: [
      "Keyboard",
      "Mouse",
      "Scanner",
      "Microphone",
      "Webcam"
    ]
  },

  {
    id: 5,
    title: "Process",
    icon: "⚙️",
    color: "#f59e0b",
    description:
      "Tahap process merupakan proses pengolahan data oleh CPU sehingga menghasilkan informasi yang berguna.",
    functions: [
      "Melakukan perhitungan",
      "Menjalankan instruksi",
      "Mengolah data",
      "Mengontrol seluruh sistem"
    ],
    examples: [
      "CPU",
      "ALU",
      "Control Unit",
      "Register"
    ]
  },

  {
    id: 6,
    title: "Output",
    icon: "🖨",
    color: "#ef4444",
    description:
      "Perangkat output berfungsi menampilkan hasil pengolahan data sehingga dapat diterima oleh pengguna.",
    functions: [
      "Menampilkan informasi",
      "Menghasilkan suara",
      "Mencetak dokumen",
      "Menampilkan gambar"
    ],
    examples: [
      "Monitor",
      "Printer",
      "Speaker",
      "Projector"
    ]
  }
];

function Simulator() {
  const [selected, setSelected] = useState(materials[0]);

  return (
    <section className="simulator">
      <h2>Komponen Sistem Komputer</h2>

      <div className="box">
        {materials.map((item) => (
          <button
            key={item.id}
            className={selected.id === item.id ? "active" : ""}
            onClick={() => setSelected(item)}
          >
            {item.icon}
            <br />
            {item.title}
          </button>
        ))}
      </div>

      <div className="display">
        <h3 style={{ color: selected.color }}>
          {selected.icon} {selected.title}
        </h3>

        <p>{selected.description}</p>

        <br />

        <h4>Fungsi Utama</h4>

        <ul className="info-list">
          {selected.functions.map((item, index) => (
            <li key={index}>✔ {item}</li>
          ))}
        </ul>

        <br />

        <h4>Contoh</h4>

        <div className="chip-container">
          {selected.examples.map((item, index) => (
            <span className="chip" key={index}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Simulator;