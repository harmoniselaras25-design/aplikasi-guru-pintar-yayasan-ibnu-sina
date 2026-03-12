
import { Document, Packer, Paragraph, AlignmentType, Table, TableRow, TableCell, WidthType, TextRun, BorderStyle, ShadingType } from "docx";
import saveAs from "file-saver";
import { FullModuleResult } from "../types";

export const downloadModuleAsDocx = async (data: FullModuleResult) => {
  const currentDate = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const doc = new Document({
    styles: {
      default: {
        document: {
          run: {
            font: "Arial",
            size: 22,
            color: "334155",
          },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 1440,
              right: 1440,
              bottom: 1440,
              left: 1440,
            }
          }
        },
        children: [
          new Paragraph({
            children: [
              new TextRun({
                text: "MODUL AJAR KURIKULUM MERDEKA",
                bold: true,
                size: 32,
                color: "0f172a",
              }),
            ],
            alignment: AlignmentType.CENTER,
            spacing: { after: 200 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `${data.mataPelajaran.toUpperCase()} - FASE ${data.fase.split(' ')[1]}`,
                bold: true,
                size: 24,
                color: "4f46e5",
              }),
            ],
            alignment: AlignmentType.CENTER,
            spacing: { after: 600 },
          }),
          
          createMainHeader("I. INFORMASI UMUM"),

          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              createTableRow("Nama Penyusun", data.namaPenyusun),
              createTableRow("Satuan Pendidikan", data.satuanPendidikan),
              createTableRow("Tahun Ajaran", data.tahunAjaran),
              createTableRow("Jenjang Sekolah", data.jenjangSekolah),
              createTableRow("Fase / Kelas", `${data.fase} / ${data.kelas}`),
              createTableRow("Mata Pelajaran", data.mataPelajaran),
              createTableRow("Alokasi Waktu", data.alokasiWaktu),
            ],
          }),

          createSectionHeading("A. KOMPETENSI AWAL"),
          createContentParagraph(data.kompetensiAwal),

          createSectionHeading("B. PROFIL PELAJAR PANCASILA"),
          createContentParagraph(data.profilPelajarPancasila),

          createSectionHeading("C. SARANA DAN PRASARANA"),
          createContentParagraph(data.saranaPrasarana),

          createSectionHeading("D. TARGET PESERTA DIDIK"),
          createContentParagraph(data.targetPesertaDidik),

          createSectionHeading("E. MODEL PEMBELAJARAN"),
          createContentParagraph(data.modelPembelajaran),

          createMainHeader("II. KOMPONEN INTI"),

          createSubHeading("A. Capaian Pembelajaran"),
          createContentParagraph(data.capaianPembelajaran),

          createSubHeading("B. Tujuan Pembelajaran"),
          createContentParagraph(data.tujuanPembelajaran),

          createSubHeading("C. Pemahaman Bermakna"),
          createContentParagraph(data.pemahamanBermakna),

          createSubHeading("D. Pertanyaan Pemantik"),
          createContentParagraph(data.pertanyaanPemantik),

          createSubHeading("E. Materi Pembelajaran"),
          createContentParagraph(data.materiPembelajaran),

          createSubHeading("F. Perangkat Pembelajaran"),
          createContentParagraph(data.perangkatPembelajaran || "-"),
          
          createSubHeading("G. Kegiatan Pembelajaran"),
          
          new Paragraph({ 
            children: [new TextRun({ text: "1. Pendahuluan", bold: true, color: "1e293b" })],
            spacing: { before: 200, after: 100 }
          }),
          createContentParagraph(data.kegiatanPembelajaran.pendahuluan),
          
          new Paragraph({ 
            children: [new TextRun({ text: "2. Kegiatan Inti", bold: true, color: "1e293b" })],
            spacing: { before: 200, after: 100 }
          }),
          createContentParagraph(data.kegiatanPembelajaran.inti),
          
          new Paragraph({ 
            children: [new TextRun({ text: "3. Penutup", bold: true, color: "1e293b" })],
            spacing: { before: 200, after: 100 }
          }),
          createContentParagraph(data.kegiatanPembelajaran.penutup),

          createSubHeading("H. Asesmen"),
          createContentParagraph(data.asesmen),

          createSubHeading("I. Diferensiasi Pembelajaran"),
          createContentParagraph(data.diferensiasi),

          createSubHeading("J. Refleksi Guru dan Peserta Didik"),
          createContentParagraph(data.refleksi),

          createMainHeader("III. LAMPIRAN"),

          createSubHeading("A. Bahan Bacaan Guru & Peserta Didik"),
          createContentParagraph(data.bahanBacaan),

          createSubHeading("B. Glosarium"),
          createContentParagraph(data.glosarium),

          createSubHeading("C. Daftar Pustaka"),
          createContentParagraph(data.daftarPustaka),

          new Paragraph({
            text: `................................., ${currentDate}`,
            alignment: AlignmentType.RIGHT,
            spacing: { before: 1200, after: 400 },
          }),

          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            borders: {
              top: { style: BorderStyle.NONE },
              bottom: { style: BorderStyle.NONE },
              left: { style: BorderStyle.NONE },
              right: { style: BorderStyle.NONE },
              insideHorizontal: { style: BorderStyle.NONE },
              insideVertical: { style: BorderStyle.NONE },
            },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    children: [
                      new Paragraph({
                        children: [new TextRun({ text: "Mengetahui,", bold: true, color: "0f172a" })],
                        alignment: AlignmentType.CENTER,
                      }),
                      new Paragraph({
                        children: [new TextRun({ text: "Kepala Sekolah", bold: true, color: "0f172a" })],
                        alignment: AlignmentType.CENTER,
                        spacing: { after: 1400 },
                      }),
                      new Paragraph({
                        children: [new TextRun({ text: "( ........................................ )", bold: true, color: "0f172a" })],
                        alignment: AlignmentType.CENTER,
                      }),
                      new Paragraph({
                        text: "NIP. ........................................",
                        alignment: AlignmentType.CENTER,
                        spacing: { after: 400 }
                      }),
                    ],
                  }),
                  new TableCell({
                    children: [
                      new Paragraph({
                        children: [new TextRun({ text: "Guru Mata Pelajaran", bold: true, color: "0f172a" })],
                        alignment: AlignmentType.CENTER,
                        spacing: { after: 1400, before: 240 },
                      }),
                      new Paragraph({
                        children: [new TextRun({ text: `( ${data.namaPenyusun.toUpperCase()} )`, bold: true, color: "0f172a" })],
                        alignment: AlignmentType.CENTER,
                      }),
                      new Paragraph({
                        text: "NIP. ........................................",
                        alignment: AlignmentType.CENTER,
                        spacing: { after: 400 }
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, `Modul_Ajar_${data.mataPelajaran.replace(/\s+/g, '_')}.docx`);
};

function createMainHeader(text: string) {
  return new Paragraph({
    children: [new TextRun({ text: text, bold: true, size: 24, color: "ffffff" })],
    shading: { type: ShadingType.CLEAR, fill: "0f172a" },
    spacing: { before: 400, after: 200 },
    indent: { left: 120 },
  });
}

function createSectionHeading(title: string) {
  return new Paragraph({
    children: [new TextRun({ text: title, bold: true, size: 22, color: "0f172a" })],
    spacing: { before: 300, after: 150 },
    border: { bottom: { color: "e2e8f0", space: 1, style: BorderStyle.SINGLE, size: 1 } }
  });
}

function createSubHeading(title: string) {
  return new Paragraph({
    children: [new TextRun({ text: title, bold: true, size: 20, color: "4f46e5" })],
    spacing: { before: 250, after: 100 },
    border: { bottom: { color: "eef2ff", space: 1, style: BorderStyle.SINGLE, size: 1 } }
  });
}

function createContentParagraph(text: string) {
  const lines = text.split('\n');
  return new Paragraph({
    children: lines.map((line, index) => new TextRun({ text: line, break: index > 0 ? 1 : 0 })),
    spacing: { after: 200, line: 360 },
    alignment: AlignmentType.BOTH, // Using BOTH for justified alignment
  });
}

function createTableRow(label: string, value: string) {
  return new TableRow({
    children: [
      new TableCell({ 
        children: [new Paragraph({ children: [new TextRun({ text: label, bold: true, size: 20, color: "475569" })] })],
        width: { size: 35, type: WidthType.PERCENTAGE },
        shading: { fill: "f8fafc" },
      }),
      new TableCell({ 
        children: [new Paragraph({ children: [new TextRun({ text: value || "-", size: 20 })] })],
        width: { size: 65, type: WidthType.PERCENTAGE },
      }),
    ],
  });
}
