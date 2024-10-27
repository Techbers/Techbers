const Our_partners = () => {
  return (
    <section className="mt-16">
      <div>
        <div className="flex items-start justify-center">
          <h2 className="px-4 text-3xl font-semibold leading-normal text-center text-lines2 md9:text-4xl md4:px-20">
            Our Work
          </h2>
        </div>
        <div className="my-5">
          <div className="grid flex-wrap items-center justify-center grid-cols-2 mx-4 md5:flex gap-x-32 ">
            <img
              decoding="async"
              width="240"
              height="200"
              src="https://devhouse.co/wp-content/uploads/2023/02/agrisync.webp"
              class="attachmentimage size-large wp-image-678 entered lazyloaded"
              alt=""
            ></img>

            <img
              decoding="async"
              width="200"
              height="100"
              class="attachmentimage size-large wp-image-677 entered lazyloaded"
              alt=""
              src="https://devhouse.co/wp-content/uploads/2023/02/humana-2.webp"
            ></img>

            <img
              decoding="async"
              width="190"
              height="50"
              class="attachmentimage mt-3"
              alt=""
              src="https://devhouse.co/wp-content/uploads/2023/02/harmos-1.webp"
            ></img>

            <img
              decoding="async"
              width="200"
              height="50"
              class="attachmentimage "
              src="https://devhouse.co/wp-content/uploads/2023/02/PUULSE-2.webp"
              data-ll-status="loaded"
            ></img>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Our_partners;
