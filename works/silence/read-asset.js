// Ascent gives this worker the same local parcel as the film.
self.onmessage = async ({ data: { id, file } }) => {
  try {
    const response = await fetch(file);
    if (!response.ok) throw new Error("Missing file " + file);
    const bytes = await response.arrayBuffer();
    const type = response.headers.get("Content-Type") || "application/octet-stream";
    self.postMessage({ id, bytes, type }, [bytes]);
  } catch (error) {
    self.postMessage({ id, error: String(error) });
  }
};
