import { Injectable, Logger } from '@nestjs/common';
import { exec, execFile } from 'child_process';

export interface ShellResult {
  stdout: string;
  stderr: string;
  exitCode: number;
}

export interface ShellOptions {
  ignoreExitCode?: boolean;
}

@Injectable()
export class ShellService {
  private readonly logger = new Logger(ShellService.name);

  execute(command: string, cwd?: string, options: ShellOptions = {}): Promise<ShellResult> {
    return new Promise((resolve, reject) => {
      this.logger.log(`Executing command: ${command} in ${cwd || 'current directory'}`);
      exec(command, { cwd }, (error, stdout, stderr) => {
        const exitCode = (error as any)?.code || 0;
        if (exitCode !== 0 && !options.ignoreExitCode) {
          this.logger.error(`Command failed with exit code ${exitCode}`);
          this.logger.error(`STDOUT: ${stdout}`);
          this.logger.error(`STDERR: ${stderr}`);
          return reject(new Error(`Command execution failed: ${command}\n\n${stderr}`));
        }
        resolve({ stdout, stderr, exitCode });
      });
    });
  }

  /**
   * Chạy `file` với `args` bằng execFile — không qua shell, nên tham số do người gọi API gửi (email, tên miền) không bao giờ
   * thành lệnh. Dùng hàm này cho mọi lệnh có dữ liệu từ request. `env` thêm biến môi trường (vd. mật khẩu) để khỏi đặt vào
   * args — args được ghi log.
   */
  run(file: string, args: string[], cwd?: string, options: ShellOptions & { env?: Record<string, string> } = {}): Promise<ShellResult> {
    return new Promise((resolve, reject) => {
      this.logger.log(`Executing: ${[file, ...args].map((a) => JSON.stringify(a)).join(' ')} in ${cwd || 'current directory'}`);
      execFile(file, args, { cwd, env: { ...process.env, ...options.env } }, (error, stdout, stderr) => {
        const exitCode = typeof (error as any)?.code === 'number' ? (error as any).code : error ? 1 : 0;
        if (exitCode !== 0 && !options.ignoreExitCode) {
          this.logger.error(`Command failed with exit code ${exitCode}`);
          this.logger.error(`STDERR: ${stderr}`);
          return reject(new Error(`Command execution failed: ${file}\n\n${stderr}`));
        }
        resolve({ stdout, stderr, exitCode });
      });
    });
  }
}
