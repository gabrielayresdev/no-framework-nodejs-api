import { parse } from "csv-parse";

export const csv_parse = async (req, res) => {
  // Read raw request into a buffer (keeps current approach of extracting
  // the uploaded file part). Then use `csv-parse` to robustly parse CSV
  // rows instead of splitting by newline manually.
  const body = await new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (data) => chunks.push(data));
    req.on("error", reject);
    req.on("end", () => {
      try {
        const raw = Buffer.concat(chunks).toString();
        const lines = raw.split(/\r?\n/);
        const csvLines = lines.slice(5, -2).join("\n");

        parse(
          csvLines,
          { trim: true, skip_empty_lines: true },
          (err, records) => {
            if (err) return reject(err);

            const tasks = records.map((cols) => {
              const [title, description] = cols;
              return {
                title,
                description,
              };
            });

            resolve(tasks);
          }
        );
      } catch (err) {
        reject(err);
      }
    });
  });

  req.body = body;
};
