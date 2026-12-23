const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatDate(value) {
  const trimmed = String(value || '').trim();
  if (!trimmed) return '';

  const match = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return trimmed;

  const [, year, month, day] = match;
  const monthName = MONTHS[Number(month) - 1];
  return monthName ? `${day} ${monthName} ${year}` : trimmed;
}

export function buildOrderMessage(order = {}) {
  const category = String(order.category || 'Custom Cake').trim();
  const itemName = String(order.itemName || '').trim();
  const price = String(order.price || '').trim();
  const customerName = String(order.customerName || '').trim();
  const customerPhone = String(order.customerPhone || '').trim();
  const pickupDate = formatDate(order.pickupDate);
  const eventDate = formatDate(order.eventDate);
  const notes = String(order.notes || '').trim();

  const lowerCat = category.toLowerCase();
  const isTraining = lowerCat.includes('train');
  const isEvent = lowerCat.includes('event');

  const headerTitle = isTraining
    ? '*DREAMMAKERS VILLA — TRAINING INQUIRY*'
    : isEvent
      ? '*DREAMMAKERS VILLA — EVENT INQUIRY*'
      : '*DREAMMAKERS VILLA — NEW ORDER*';

  const detailsHeading = isTraining
    ? '*Programme Details*'
    : isEvent
      ? '*Event Details*'
      : '*Order Details*';

  const closingLine = isTraining
    ? '_Kindly share tuition, schedule & next intake details. Thank you!_'
    : '_Kindly confirm availability, price & pickup/delivery. Thank you!_';

  const dateLabel = isTraining ? 'Preferred Start' : 'Pickup Date';

  const detailLines = [
    `• *Category:* ${category}`,
    `• *Item:* ${itemName || 'Please help me choose'}`,
    price ? `• *Price:* ${price}` : '',
    pickupDate ? `• *${dateLabel}:* ${pickupDate}` : '',
    eventDate ? `• *Event Date:* ${eventDate}` : '',
    notes ? `• *Notes:* ${notes}` : '',
  ].filter(Boolean);

  const customerLines = [
    customerName ? `• *Name:* ${customerName}` : '',
    customerPhone ? `• *Phone:* ${customerPhone}` : '',
  ].filter(Boolean);

  return [
    headerTitle,
    '_Cakes · Pastries · Events_',
    '━━━━━━━━━━━━━━',
    '',
    detailsHeading,
    ...detailLines,
    ...(customerLines.length ? ['', '*Customer Info*', ...customerLines] : []),
    '',
    '━━━━━━━━━━━━━━',
    closingLine,
  ]
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function buildProductOrderMessage(item = {}) {
  return buildOrderMessage({
    category: item.category || 'Custom Cake',
    itemName: item.name,
    price: item.price,
    notes: item.serves ? `Size / serves: ${item.serves}` : '',
  });
}

export function buildQuickOrderMessage() {
  return [
    '*DREAMMAKERS VILLA*',
    'Cakes · Pastries · Events',
    '',
    '━━━━━━━━━━━━━━━━━━',
    '',
    'Hello! I would like to place an order.',
    '',
    '_Kindly send your menu and help me choose. Thank you!_',
  ].join('\n');
}

const CANVAS_WIDTH = 1080;
const CANVAS_HEIGHT = 1600;
const CANVAS_SCALE = 0.75;

const COLORS = {
  background: '#FFF9F3',
  card: '#FFFFFF',
  chocolate: '#3B2418',
  chocolateSoft: '#7A624F',
  tangerine: '#EA6B1E',
  sunshine: '#F8C852',
  cream: '#F6EFE6',
};

function roundedRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth) {
  const paragraphs = String(text || '')
    .split('\n')
    .map((part) => part.trim())
    .filter(Boolean);

  if (!paragraphs.length) return [''];

  return paragraphs.flatMap((paragraph) => {
    const words = paragraph.split(/\s+/);
    const lines = [];
    let line = '';

    for (const word of words) {
      const testLine = line ? `${line} ${word}` : word;
      if (ctx.measureText(testLine).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = testLine;
      }
    }

    if (line) lines.push(line);
    return lines;
  });
}

function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, maxLines = Infinity) {
  const lines = wrapText(ctx, text, maxWidth);
  const visible = lines.slice(0, maxLines);

  if (lines.length > maxLines && visible.length) {
    let truncated = visible[visible.length - 1];
    while (ctx.measureText(`${truncated}…`).width > maxWidth && truncated.length) {
      truncated = truncated.slice(0, -1);
    }
    visible[visible.length - 1] = `${truncated}…`;
  }

  visible.forEach((line, index) => ctx.fillText(line, x, y + index * lineHeight));
  return y + visible.length * lineHeight;
}

function drawRow(ctx, label, value, y, options = {}) {
  const { maxLines = 1, lineHeight = 42, fontSize = 36 } = options;

  ctx.font = "700 22px Inter, Arial, sans-serif";
  ctx.fillStyle = COLORS.chocolateSoft;
  ctx.fillText(label.toUpperCase(), 100, y);

  ctx.font = `600 ${fontSize}px Inter, Arial, sans-serif`;
  ctx.fillStyle = COLORS.chocolate;
  return drawWrappedText(ctx, value || '—', 100, y + 38, 880, lineHeight, maxLines);
}

export async function createOrderImage(order = {}) {
  if (document.fonts?.ready) await document.fonts.ready;

  const canvas = document.createElement('canvas');
  canvas.width = Math.round(CANVAS_WIDTH * CANVAS_SCALE);
  canvas.height = Math.round(CANVAS_HEIGHT * CANVAS_SCALE);

  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas is not available in this browser.');

  ctx.scale(CANVAS_SCALE, CANVAS_SCALE);
  ctx.textBaseline = 'top';
  ctx.fillStyle = COLORS.background;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // Lightweight layered card shadow (avoids slow 44px CPU shadowBlur)
  roundedRect(ctx, 56, 68, 968, 1488, 48);
  ctx.fillStyle = 'rgba(59, 36, 24, 0.08)';
  ctx.fill();

  roundedRect(ctx, 56, 56, 968, 1488, 48);
  ctx.fillStyle = COLORS.card;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(59, 36, 24, 0.1)';
  ctx.stroke();

  roundedRect(ctx, 56, 56, 968, 232, 48);
  ctx.fillStyle = COLORS.chocolate;
  ctx.fill();

  const lowerCat = String(order.category || '').toLowerCase();
  const badgeText = lowerCat.includes('train')
    ? 'TRAINING SLIP'
    : lowerCat.includes('event')
      ? 'EVENT INQUIRY'
      : 'ORDER / ENQUIRE';

  ctx.font = '700 20px Inter, Arial, sans-serif';
  const badgeTextWidth = ctx.measureText(badgeText).width;
  const badgeWidth = Math.ceil(badgeTextWidth) + 44;
  const badgeHeight = 52;
  const badgeX = 980 - badgeWidth;
  const badgeY = 114;

  roundedRect(ctx, badgeX, badgeY, badgeWidth, badgeHeight, badgeHeight / 2);
  ctx.fillStyle = COLORS.tangerine;
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(badgeText, badgeX + 22, badgeY + 16);

  const maxBrandWidth = badgeX - 100 - 28;
  let brandFontSize = 42;
  let brandWidth = 0;
  let villaWidth = 0;

  while (brandFontSize > 28) {
    ctx.font = `700 ${brandFontSize}px 'Archivo Black', Arial, sans-serif`;
    brandWidth = ctx.measureText('DREAMMAKERS').width;
    villaWidth = ctx.measureText('VILLA').width;
    if (brandWidth + 10 + villaWidth <= maxBrandWidth) break;
    brandFontSize -= 2;
  }

  const brandY = 114 + Math.round((badgeHeight - brandFontSize) / 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('DREAMMAKERS', 100, brandY);
  ctx.fillStyle = COLORS.tangerine;
  ctx.fillText('VILLA', 100 + brandWidth + 10, brandY);

  ctx.font = '700 22px Inter, Arial, sans-serif';
  ctx.fillStyle = COLORS.sunshine;
  ctx.fillText('CAKES · PASTRIES · EVENTS', 102, 184);

  ctx.font = "700 56px 'Archivo Black', Arial, sans-serif";
  ctx.fillStyle = COLORS.chocolate;
  ctx.fillText('ORDER SUMMARY', 100, 340);

  ctx.fillStyle = COLORS.tangerine;
  ctx.fillRect(100, 416, 880, 6);

  const dateLabel = new Date().toLocaleDateString('en-NG', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  ctx.font = '600 22px Inter, Arial, sans-serif';
  ctx.fillStyle = COLORS.chocolateSoft;
  ctx.fillText(dateLabel, 100, 444);

  const pickupDate = formatDate(order.pickupDate);
  const eventDate = formatDate(order.eventDate);
  const isTrainingOrder = lowerCat.includes('train');

  let rowY = 500;
  rowY = drawRow(ctx, 'Category', order.category, rowY) + 54;
  rowY = drawRow(ctx, 'Item', order.itemName, rowY, { maxLines: 2 }) + 54;
  if (order.price) rowY = drawRow(ctx, 'Price', order.price, rowY) + 54;
  rowY = drawRow(ctx, 'Name', order.customerName, rowY) + 54;
  rowY = drawRow(ctx, 'Phone', order.customerPhone, rowY) + 54;
  rowY = drawRow(ctx, isTrainingOrder ? 'Preferred Start' : 'Pickup Date', pickupDate, rowY) + 54;
  if (eventDate) rowY = drawRow(ctx, 'Event Date', eventDate, rowY) + 54;
  rowY = drawRow(ctx, 'Details', order.notes, rowY, {
    maxLines: 3,
    fontSize: 32,
    lineHeight: 40,
  }) + 36;

  const footerY = Math.min(rowY, 1384);

  roundedRect(ctx, 100, footerY, 880, 132, 28);
  ctx.fillStyle = COLORS.cream;
  ctx.fill();

  ctx.font = '700 24px Inter, Arial, sans-serif';
  ctx.fillStyle = COLORS.chocolate;
  ctx.fillText('DREAMMAKERS VILLA', 132, footerY + 24);
  ctx.font = '600 20px Inter, Arial, sans-serif';
  ctx.fillStyle = COLORS.chocolateSoft;
  ctx.fillText('0803 321 0558  ·  0903 597 9945', 132, footerY + 60);
  ctx.fillText('dreammakersvilla74@gmail.com', 132, footerY + 90);

  ctx.font = '600 20px Inter, Arial, sans-serif';
  ctx.fillStyle = COLORS.tangerine;
  ctx.fillText('Crafted fresh, made to celebrate.', 100, footerY + 160);

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Could not create the order image.'));
    }, 'image/png');
  });
}

export async function toImageBlob(image) {
  if (image instanceof Blob) return image;

  if (typeof image === 'string') {
    const response = await fetch(image);
    return response.blob();
  }

  if (typeof HTMLCanvasElement !== 'undefined' && image instanceof HTMLCanvasElement) {
    return new Promise((resolve, reject) => {
      image.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Could not create the order image.'));
      }, 'image/png');
    });
  }

  throw new Error('Unsupported order image format.');
}

export function getOrderImageFilename(order = {}) {
  const slug = String(order.itemName || order.category || 'order')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);

  const date = new Date().toISOString().slice(0, 10);
  return `dreammakers-order-${slug || 'request'}-${date}.png`;
}

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function copyTextWithTextarea(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  }

  textarea.remove();
  return copied;
}

export async function copyImage(blob) {
  if (
    typeof navigator === 'undefined' ||
    !navigator.clipboard?.write ||
    typeof ClipboardItem === 'undefined'
  ) {
    return false;
  }

  try {
    const imageBlob = await toImageBlob(blob);
    const pngBlob =
      imageBlob.type === 'image/png'
        ? imageBlob
        : new Blob([imageBlob], { type: 'image/png' });

    await navigator.clipboard.write([new ClipboardItem({ 'image/png': pngBlob })]);
    return true;
  } catch {
    return false;
  }
}

export async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return copyTextWithTextarea(text);
    }
  }

  return copyTextWithTextarea(text);
}
