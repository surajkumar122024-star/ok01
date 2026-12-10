"use client";

import DocumentPhotoClient from "@/components/DocumentPhotoClient";

export default function AadhaarPhotoClient() {
  return (
    <DocumentPhotoClient
      toolTitle="Aadhaar Photo: Can You Update It Online? + 35×45 mm Photo Maker"
      toolDescription="An Aadhaar photo is captured live at an Aadhaar centre, so you do not upload one. If another form asks for a 35 × 45 mm (3.5 × 4.5 cm) photo, crop and resize it here. Everything runs in your browser."
      widthMM={35}
      heightMM={45}
      dpi={300}
      maxSizeKB={100}
      bgHint="For forms that ask for a 35 × 45 mm photo: use a recent, clear photo facing the camera, with a plain light background."
      fileNamePrefix="photo_35x45mm"
      contentSlug="aadhaar-photo"
      aboutText="Published guides say an Aadhaar photo update cannot be done online: the photo is captured live by an operator at an Aadhaar Seva Kendra or enrolment centre, and you do not bring or upload a photo. This page also includes a general 35 × 45 mm photo maker, which is a common size on other Indian forms. Always follow the size stated on the form you are filling in."
      faqs={[
        { q: 'Can I upload a new photo to my Aadhaar online?', a: 'According to published guides, no. Photo changes are treated as a biometric update and are done in person, where the centre captures your photo live. Check uidai.gov.in for the current process.' },
        { q: 'Do I need to carry a photo to an Aadhaar centre?', a: 'Guides say no, because the operator takes the photo on the spot.' },
        { q: 'What is this tool for, then?', a: 'It crops and resizes a photo to 35 × 45 mm (3.5 × 4.5 cm), a size some other forms ask for. Use the size written on your own form.' },
      ]}
    />
  );
}
