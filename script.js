const storedImagePath = "a2.jpeg";

// Load stored signature
const storedImg = document.getElementById("storedImg");
storedImg.src = storedImagePath;

function compareSignature() {
  const upload = document.getElementById("upload").files[0];
  if (!upload) {
    alert("Please upload a signature image");
    return;
  }

  const uploadedImg = document.getElementById("uploadedImg");
  uploadedImg.src = URL.createObjectURL(upload);

  const img1 = new Image();
  const img2 = new Image();

  img1.src = storedImagePath;
  img2.src = uploadedImg.src;

  img1.onload = () => img2.onload = () => compareImages(img1, img2);
}

function compareImages(img1, img2) {
  const canvas1 = document.getElementById("canvas1");
  const canvas2 = document.getElementById("canvas2");

  const ctx1 = canvas1.getContext("2d");
  const ctx2 = canvas2.getContext("2d");

  const width = 200;
  const height = 100;

  canvas1.width = canvas2.width = width;
  canvas1.height = canvas2.height = height;

  ctx1.drawImage(img1, 0, 0, width, height);
  ctx2.drawImage(img2, 0, 0, width, height);

  const data1 = ctx1.getImageData(0, 0, width, height).data;
  const data2 = ctx2.getImageData(0, 0, width, height).data;

  let match = 0;
  let total = data1.length;

  for (let i = 0; i < total; i += 4) {
    const diff =
      Math.abs(data1[i] - data2[i]) +
      Math.abs(data1[i + 1] - data2[i + 1]) +
      Math.abs(data1[i + 2] - data2[i + 2]);

    if (diff < 50) match++;
  }

  const percentage = ((match / (total / 4)) * 100).toFixed(2);
  document.getElementById("result").innerText =
    `Signature Match: ${percentage}%`;
}
