import { LocalConfigStorage, type ConfigCollection, type ConfigStorage } from '../state/config-storage.ts';

/** Shared repository file; stale tabs must reload instead of overwriting newer work. */
export class RepositoryStorage implements ConfigStorage {
  private revision: string | null = null;
  constructor(private request: typeof fetch = (...args) => globalThis.fetch(...args)) {}
  async read(): Promise<ConfigCollection> {
    const response = await this.request('/api/home-gym', { cache: 'no-store' });
    if (!response.ok) throw new Error('Could not read data/home-gym.json. Start the local app server.');
    const raw = await response.text();
    const result = await new LocalConfigStorage({ getItem: () => raw, setItem: () => {} }).read();
    this.revision = response.headers.get('ETag');
    return result;
  }
  async write(value: ConfigCollection) {
    if (!this.revision) throw new Error('Reload the layout before saving to the repo.');
    const response = await this.request('/api/home-gym', {
      method: 'PUT', headers: { 'Content-Type': 'application/json', 'If-Match': this.revision },
      body: JSON.stringify({ ...value, version: 2 }),
    });
    if (response.status === 409) throw new Error('The repo layout changed in another tab. Export your edits, then reload.');
    if (!response.ok) throw new Error('Saving data/home-gym.json failed. Export your edits as JSON.');
    this.revision = response.headers.get('ETag');
  }
}
