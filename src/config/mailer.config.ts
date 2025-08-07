// src/config/mailer.config.ts
import { MailerOptions } from '@nestjs-modules/mailer';

export const mailerConfig: MailerOptions = {
  transport: {
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
      user: 'deepak.kumar@digipineinfotech.com',
      pass: 'upsx iefl djon ncbh',
    },
  },
  defaults: {
    from: '"No Reply" <noreply@yourdomain.com>',
  },
};


