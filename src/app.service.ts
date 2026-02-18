/**
 * App-level service – health and root logic.
 */
export class AppService {
  getHealth(): { status: string } {
    return { status: 'ok' };
  }
}
