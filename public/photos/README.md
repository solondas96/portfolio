# Photos

Drop 6–9 photos here for the Photography section.

- Format: JPG or WebP
- Size: about 1600px on the long edge
- File size: under 300KB each

Then add an entry to `PHOTOS` in `src/data/photos.ts` for each file:

```ts
{ src: '/photos/example.webp', alt: 'Describe the photo', account: 'frame-theory' }
```

`account` is `'frame-theory'` (colour, travel) or `'afterlight'` (monochrome).
While `PHOTOS` is empty, the section shows only a compact strip with the two Instagram links.
