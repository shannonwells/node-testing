import {ParquetReader, ParquetSchema, ParquetWriter} from "@dsnp/parquetjs";
import {S3Client} from "@aws-sdk/client-s3";
import {Readable} from "stream";
import {Upload} from "@aws-sdk/lib-storage";
import {stringify} from 'csv-stringify';
import zlib from "zlib";

const sample = (list: Array<any>): any => {
  return list[Math.floor(Math.random() * list.length)];
}

// creates a test schema
function mkTestSchema(opts: any) {
  return new ParquetSchema({
    name: {type: 'UTF8', compression: opts.compression},
    quantity: {type: 'INT32', optional: true, compression: opts.compression},
    price: {type: 'DOUBLE', compression: opts.compression},
    date: {type: 'TIMESTAMP_MICROS', compression: opts.compression},
    day: {type: 'DATE', compression: opts.compression},
    finger: {type: 'FIXED_LEN_BYTE_ARRAY', compression: opts.compression, typeLength: 5},
    inter: {type: 'INTERVAL', compression: opts.compression},
    stock: {
      repeated: true,
      fields: {
        quantity: {type: 'INT32', repeated: true},
        warehouse: {type: 'UTF8', compression: opts.compression},
      }
    },
    colour: {type: 'UTF8', repeated: true, compression: opts.compression},
    meta_json: {type: 'BSON', optional: true, compression: opts.compression},
  });
};

// creates one test row.
function mkTestRow() {
  const colours = ['red', 'green', 'blue', 'yellow', 'purple', 'brown'];
  const warehouses = ['South City', 'Fairfield', 'Burbank']

  const vtime = new Date(Math.floor(Math.random() * 10000));
  const name = sample(['apples', 'oranges', 'kiwi', 'banana'])
  const quantity = Math.floor(Math.random() * 100);
  const price = Math.random() * 10;
  const date = new Date(price * 10000);

  return {
    name,
    quantity,
    price,
    day: new Date('2017-11-26'),
    date,
    finger: "FNORD",
    inter: {months: 42, days: 23, milliseconds: 777},
    stock: [
      {quantity: Math.floor(Math.random() * 1000), warehouse: sample(warehouses)},
      {quantity: Math.floor(Math.random() * 100), warehouse: sample(warehouses)}
    ],
    colour: [sample(colours), sample(colours)],
    meta_json: {expected_ship_date: vtime}
  };
}

const writeTestFile = async (opts, outputPath) => {
  let schema = mkTestSchema(opts);

  let writer = await ParquetWriter.openFile(schema, outputPath, opts);
  writer.setMetadata("myuid", "420");
  writer.setMetadata("fnord", "dronf");

  for (let i = 0; i < 1000000; i++) {
    const row = mkTestRow();
    await writer.appendRow(row);
  }
  await writer.close();
}

const doIt = async (init: boolean): Promise<void> => {

};

const main = async (): Promise<void> => {
  const init = false;
  try {
    if (init) {
      const testBigSnappy = 'testBig.snappy.parquet';
      const snappyOpts = {useDataPageV2: true, compression: 'SNAPPY'};
      await writeTestFile(snappyOpts, testBigSnappy);
    } else {
      const s3 = new S3Client({
        region: 'us-west-1',
        credentials: {
          accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
        }
      });
      const Bucket = process.env.AWS_BUCKET_NAME || '';
      let Key = 'testBig.snappy.parquet';

      const s3Reader = await ParquetReader.openS3(s3, {Bucket, Key});
      console.log(s3Reader.envelopeReader?.metadata);

      let Body = Readable.from(s3Reader).pipe(stringify({header: true})).pipe(zlib.createGzip());
      Key = Key + ".gz";

      const upload = new Upload({
        client: s3,
        params: {Bucket, Key, Body},
        queueSize: 9
      });
      upload.on("httpUploadProgress", (progress) => {
        console.log(progress);
      });
      var uploadResponse = await upload.done();
      console.log('uploadResponse::', uploadResponse);
    }
  } catch (error) {
    console.error(error)
  }
}

main();
