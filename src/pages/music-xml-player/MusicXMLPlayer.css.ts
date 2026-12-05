import { globalStyle, style } from '@vanilla-extract/css';
import { vars } from '../../tokens/contract.css';

globalStyle('body', { margin: 0, fontFamily: 'system-ui, sans-serif' });

export const grid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(22rem, 1fr))',
});

globalStyle('body', {
  background: vars.color.surface,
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
  border: '5px solid magenta',
  borderRadius: '15px',
  margin: '10px'
});

export const mainContent = style({
  background: vars.color.surface,
  color: vars.color.text,
  fontFamily: vars.font.family.body,
  lineHeight: vars.font.lineHeight.normal,
  padding: '20px',
  maxWidth: '1000px',
  margin: 0,
});

globalStyle(`${mainContent} main`, {
  display: 'flex',
  justifyContent: 'flex-start',
});

globalStyle(`${panel} ul`, {
  listStyle: 'none',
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
.RowPanel {
  width: 24vw;
}
.RowPanel .box {
	padding: 4px;
	border: 4px double #ccc;
	border-radius: 4px;
	margin: 4px;
}
*/
