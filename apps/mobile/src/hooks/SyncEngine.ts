export interface SyncTimestamp {
    ayahId: string;
    startTime: number; // in ms
    endTime?: number;  // in ms
}

export class SyncEngine {
    private timestamps: SyncTimestamp[] = [];
    private currentAyahIndex: number = 0;
    private ayahs: string[] = [];

    constructor(ayahs: string[]) {
        this.ayahs = ayahs;
    }

    recordTap(currentTime: number): SyncTimestamp | null {
        if (this.currentAyahIndex >= this.ayahs.length) return null;

        const previousTimestamp = this.timestamps[this.currentAyahIndex - 1];
        if (previousTimestamp) {
            previousTimestamp.endTime = currentTime;
        }

        const newTimestamp: SyncTimestamp = {
            ayahId: this.ayahs[this.currentAyahIndex],
            startTime: currentTime,
        };

        this.timestamps.push(newTimestamp);
        this.currentAyahIndex++;

        return newTimestamp;
    }

    getTimestamps(): SyncTimestamp[] {
        return this.timestamps;
    }

    reset() {
        this.timestamps = [];
        this.currentAyahIndex = 0;
    }
}
