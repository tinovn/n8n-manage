// Domain va email di vao lenh shell chay bang root (certbot, ln, n8n CLI) nen chi
// cho phep ky tu an toan. @IsEmail mot minh van nhan dau backtick, $, {, }, |.
export const DOMAIN_PATTERN = /^(?!-)[A-Za-z0-9-]{1,63}(?<!-)(\.[A-Za-z0-9-]{1,63})*(\.[A-Za-z]{2,})$/;
export const SAFE_EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
