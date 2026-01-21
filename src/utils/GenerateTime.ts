export class GenerateTime {
    private totalMilliseconds: number = 0;

    private static MS_PER_SECOND = 1000;
    private static MS_PER_MINUTE = GenerateTime.MS_PER_SECOND * 60;
    private static MS_PER_HOUR = GenerateTime.MS_PER_MINUTE * 60;

    static Hours(hours: number = 0): GenerateTime {
        return new GenerateTime().Hours(hours);
    }

    static Minutes(minutes: number = 0): GenerateTime {
        return new GenerateTime().Minutes(minutes);
    }

    static Seconds(seconds: number = 0): GenerateTime {
        return new GenerateTime().Seconds(seconds);
    }

    static Milliseconds(milliseconds: number = 0): GenerateTime {
        return new GenerateTime().Milliseconds(milliseconds);
    }

    Hours(hours: number): this {
        this.addMilliseconds(hours * GenerateTime.MS_PER_HOUR);
        return this;
    }

    Minutes(minutes: number): this {
        this.addMilliseconds(minutes * GenerateTime.MS_PER_MINUTE);
        return this;
    }

    Seconds(seconds: number): this {
        this.addMilliseconds(seconds * GenerateTime.MS_PER_SECOND);
        return this;
    }

    Milliseconds(milliseconds: number): this {
        this.addMilliseconds(milliseconds);
        return this;
    }

    InSeconds(): number {
        return this.totalMilliseconds / GenerateTime.MS_PER_SECOND;
    }

    InMilliseconds(): number {
        return this.totalMilliseconds;
    }

    InMinutes(): number {
        return this.totalMilliseconds / GenerateTime.MS_PER_MINUTE;
    }

    InHours(): number {
        return this.totalMilliseconds / GenerateTime.MS_PER_HOUR;
    }

    private addMilliseconds(milliseconds: number): void {
        this.totalMilliseconds += milliseconds;
    }
}
