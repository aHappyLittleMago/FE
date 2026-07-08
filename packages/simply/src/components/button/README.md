# simply-button

A themed, accessible button web component.

主题化、可访问的按钮 Web 组件。

## Usage / 用法

```html
<simply-button>Click me</simply-button>
<simply-button variant="secondary" size="lg">Large Secondary</simply-button>
<simply-button variant="outline" disabled>Disabled</simply-button>
```

```typescript
import '@simply/ui';
// or
import { SimplyButton } from '@simply/ui';
```

## Properties / 属性

| Property   | Attribute  | Type                                   | Default     | Description / 说明              |
|------------|------------|----------------------------------------|-------------|---------------------------------|
| `variant`  | `variant`  | `'primary' \| 'secondary' \| 'outline'` | `'primary'` | Visual style / 视觉样式         |
| `size`     | `size`     | `'sm' \| 'md' \| 'lg'`                  | `'md'`      | Button size / 按钮尺寸          |
| `disabled` | `disabled` | `boolean`                              | `false`     | Disables interaction / 禁用交互 |
| `type`     | `type`     | `'button' \| 'submit' \| 'reset'`       | `'button'`  | Native button type / 原生类型   |

## Events / 事件

| Event          | Detail                          | Description / 说明                          |
|----------------|---------------------------------|---------------------------------------------|
| `simply-click` | `{ originalEvent: MouseEvent }` | Fired on click when not disabled / 未禁用时点击触发 |

## Slots / 插槽

| Slot    | Description / 说明        |
|---------|---------------------------|
| default | Button label text / 按钮文案 |

## CSS Parts

| Part     | Description / 说明              |
|----------|---------------------------------|
| `button` | The native button element / 原生按钮 |

## CSS Variables

Uses design tokens from `@simply/ui/tokens`. Override on `:host` or a parent:

使用 `@simply/ui/tokens` 设计令牌。可在 `:host` 或父元素上覆盖：

```css
simply-button {
  --simply-color-primary: #7c3aed;
}
```
