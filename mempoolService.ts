const BASE_URL = 'https://mempool.space/api';

export interface TxStatus {
  confirmed: boolean;
  block_height?: number;
  block_hash?: string;
  block_time?: number;
}

export interface BitcoinTransaction {
  txid: string;
  version: number;
  locktime: number;
  size: number;
  weight: number;
  fee: number;
  vin: unknown[];
  vout: unknown[];
  status: TxStatus;
}

export class MempoolService {
  private async request<T>(path: string): Promise<T> {
    const res = await fetch(`${BASE_URL}${path}`);
    if (!res.ok) {
      if (res.status === 404) {
        throw new Error(`डेटा नहीं मिला: ${path}`);
      }
      throw new Error(`Mempool API त्रुटि (${res.status}): ${res.statusText}`);
    }
    return res.json() as Promise<T>;
  }

  async getTransaction(txid: string): Promise<BitcoinTransaction> {
    return this.request<BitcoinTransaction>(`/tx/${encodeURIComponent(txid)}`);
  }

  async getTransactionStatus(txid: string): Promise<TxStatus> {
    return this.request<TxStatus>(`/tx/${encodeURIComponent(txid)}/status`);
  }

  async getAddressTransactions(address: string, afterTxid?: string): Promise<BitcoinTransaction[]> {
    const query = afterTxid ? `?after_txid=${encodeURIComponent(afterTxid)}` : '';
    return this.request<BitcoinTransaction[]>(`/address/${encodeURIComponent(address)}/txs${query}`);
  }

  async getRecentMempoolTransactions(): Promise<unknown[]> {
    return this.request<unknown[]>('/mempool/recent');
  }
}
