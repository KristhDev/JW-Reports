import { MoveFileOptions } from '@domain/types';

export abstract class ExternalStorageAdapterContract {
    public abstract moveFileOfInternalExtorage(options: MoveFileOptions): Promise<void>;
}