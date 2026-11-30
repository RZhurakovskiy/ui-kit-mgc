import { describe, expect, it } from 'vitest';
import { mount, spy } from '../helpers';

describe('dropzone', () => {
  it('принимает файл подходящего типа и отклоняет чужой', async () => {
    const host = await mount(`
      <div class="mg-dropzone" data-mg="dropzone" data-max-size="1">
        <div class="mg-dropzone__body">Сюда</div>
        <input type="file" accept=".csv">
        <ul class="mg-files"></ul>
      </div>`);
    const root = host.querySelector('[data-mg="dropzone"]')!;
    const rejected = spy(root, 'reject');
    const drop = new Event('drop', { bubbles: true, cancelable: true });
    Object.defineProperty(drop, 'dataTransfer', {
      value: { files: [new File(['a,b'], 'shift.csv', { type: 'text/csv' }), new File(['x'], 'photo.png', { type: 'image/png' })] },
    });
    root.dispatchEvent(drop);
    expect(host.querySelector('.mg-files__name')!.textContent).toBe('shift.csv');
    expect(rejected[0].rejected).toHaveLength(1);
    expect(rejected[0].rejected[0].file.name).toBe('photo.png');
  });
});
