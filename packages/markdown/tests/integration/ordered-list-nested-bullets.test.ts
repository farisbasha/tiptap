import { Document } from '@tiptap/extension-document'
import { BulletList, ListItem, OrderedList } from '@tiptap/extension-list'
import { Paragraph } from '@tiptap/extension-paragraph'
import { Text } from '@tiptap/extension-text'
import { describe, expect, it } from 'vite-plus/test'

import { MarkdownManager } from '../../src/MarkdownManager.js'

const item = (text: string, ...rest: object[]) => ({
  type: 'listItem',
  content: [{ type: 'paragraph', content: [{ type: 'text', text }] }, ...rest],
})

describe('Bullet items nested in an ordered list item', () => {
  const markdownManager = new MarkdownManager({
    extensions: [Document, Paragraph, Text, BulletList, OrderedList, ListItem],
  })

  it.each([3, 4, 5])('keeps bullets indented by %i spaces as siblings', spaces => {
    const pad = ' '.repeat(spaces)
    const markdown = [
      '1. Item one',
      `${pad}- a`,
      `${pad}- b`,
      `${pad}- c`,
      '2. Item two',
      `${pad}- d`,
      `${pad}- e`,
    ].join('\n')

    expect(markdownManager.parse(markdown)).toEqual({
      type: 'doc',
      content: [
        {
          type: 'orderedList',
          content: [
            item('Item one', { type: 'bulletList', content: [item('a'), item('b'), item('c')] }),
            item('Item two', { type: 'bulletList', content: [item('d'), item('e')] }),
          ],
        },
      ],
    })
  })
})
