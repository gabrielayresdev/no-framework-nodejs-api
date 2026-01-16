import assert from "node:assert";
import { generate } from "csv-generate";
import { parse } from "csv-parse";

export const csv_parse = async (req, res) => {
  //   // Initialise the parser by generating random records
  //   const parser = generate({
  //     high_water_mark: 64 * 64,
  //     length: 100,
  //   }).pipe(parse());
  //   // Initialise count
  //   let count = 0;
  //   // Report start
  //   process.stdout.write("start\n");
  //   // Iterate through each records
  //   for await (const record of parser) {
  //     // Report current line
  //     process.stdout.write(`${count++} ${record.join(",")}\n`);
  //     // Fake asynchronous operation
  //     await new Promise((resolve) => setTimeout(resolve, 100));
  //   }
  //   // Report end
  //   process.stdout.write("...done\n");
  //   // Validation
  //   assert.strictEqual(count, 100);

  const body = await new Promise((resolve, reject) => {
    let chunks = [];
    req.on("data", (data) => {
      chunks.push(data);
    });
    req.on("error", reject);
    req.on("end", () => {
      const tasks = Buffer.concat(chunks)
        .toString()
        .split("\n")
        .slice(5, -2)
        .map((line) => {
          const [title, description, completed] = line.split(",");
          return {
            title,
            description,
            completed: completed.trim().toLocaleLowerCase() === "true",
          };
        });

      resolve(tasks);
    });
  });
  // Attach the raw body so downstream handlers can access it.
  // Note: for proper multipart/form-data parsing use a dedicated parser (busboy/multer).
  req.body = body;
};
