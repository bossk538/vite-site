import { globalStyle, style } from '@vanilla-extract/css';
import { vars } from '../../tokens/contract.css';

globalStyle('body', { margin: 0, fontFamily: 'system-ui, sans-serif' });

export const grid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(22rem, 1fr))',
});

export const panel = style({
  background: vars.color.surface,
  color: vars.color.text,
  fontFamily: vars.font.family.body,
  lineHeight: vars.font.lineHeight.normal,
  padding: vars.dimension.space.xl,
  display: 'flex',
  flexDirection: 'column',
  gap: vars.dimension.space.md,
});

export const heading = style({ margin: 0, fontSize: vars.font.size.large });

export const row = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: vars.dimension.space.sm,
});

export const swatches = style({ display: 'flex' });
export const swatch = style({ flex: 1, height: vars.dimension.space.lg });
export const canvas = style({
  border: '1px solid #ccc',
  padding: '10px',
  minHeight: '400px',
  backgroundColor: '#fff',
  overflowX: 'auto',
  width: '75vw',
});
/*
.MusicXMLPlayer {
  padding: 20px;
  font-family: sans-serif;
  max-width: 1000px;
  margin: 0;
}
.MusicXMLPlayer main {
  display: flex;
  justify-content: flex-start;
}
.RowPanel {
  width: 24vw;
}
.RowPanel ul {
  list-style: none;
}
.RowPanel .box {
	padding: 4px;
	border: 4px double #ccc;
	border-radius: 4px;
	margin: 4px;
}
*/
