document.querySelector(".banner").innerHTML = [1, 2, 3, 4, 5, 6]
  .map((block) => {
    const photos = [block, block + 6, block + 12];
    return `<div>${photos.map((photo) => `<img src="images/banner/${photo}.webp" alt="" loading="lazy" />`).join("")}</div>`;
  })
  .join("");
