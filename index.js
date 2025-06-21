import { describe, it } from 'mocha';
import { exec } from 'child_process';

describe('test es6 classes', () => {
  it('pass', (done) => {
    exec('codependence --update', (err, stdout, stderr) => {
      if (err) {
        console.error(err.stack);
        console.error(stdout.toString());
        console.error(stderr.toString());
        done(err);
        return;
      }
      done();
    });
  });
});
