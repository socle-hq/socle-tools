import { act, fireEvent, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { api } from '@/lib/api/api'
import { addImages, addImagesNamed, mockStartJob, openTool, startInput } from '@/test/tool-helpers'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('IMG-02 compress images', () => {
  it('IMG-02 criterion 1: Recommended compresses JPG photos and the queue shows the size saved', async () => {
    const { router } = openTool('images', 'compress-images')
    await addImages()

    expect(screen.getByRole('radio', { name: /Recommended/ }).getAttribute('aria-checked')).toBe('true')
    expect(screen.getByRole('radio', { name: /Strong/ }).getAttribute('aria-checked')).toBe('false')

    const start = mockStartJob('done')
    fireEvent.click(screen.getByRole('button', { name: /^Compress \d+ images$/ }))

    await waitFor(() => {
      expect(start).toHaveBeenCalled()
    })
    expect(startInput(start).toolId).toBe('compress-images')
    expect(startInput(start).options).toEqual({
      level: 'recommended',
      lossy_png: false,
      keep_metadata: false,
    })

    await act(async () => {
      await router.navigate({ to: '/queue' })
    })
    await screen.findByRole('heading', { name: 'Queue' })
    expect(screen.getByText('4 MB → 1 MB')).toBeTruthy()
  })

  it('sends the Strong level when it is chosen', async () => {
    openTool('images', 'compress-images')
    await addImages()

    fireEvent.click(screen.getByRole('radio', { name: /Strong/ }))
    const start = mockStartJob('done')
    fireEvent.click(screen.getByRole('button', { name: /^Compress \d+ images$/ }))

    await waitFor(() => {
      expect(start).toHaveBeenCalled()
    })
    expect(startInput(start).options).toMatchObject({ level: 'strong' })
  })

  it('IMG-02 criterion 2: PNG files are compressed losslessly unless lossy is chosen', async () => {
    openTool('images', 'compress-images')
    await addImages()

    const lossy = screen.getByRole('switch', { name: 'Make PNG images even smaller' })
    expect(lossy.getAttribute('aria-checked')).toBe('false')

    fireEvent.click(lossy)
    const start = mockStartJob('done')
    fireEvent.click(screen.getByRole('button', { name: /^Compress \d+ images$/ }))

    await waitFor(() => {
      expect(start).toHaveBeenCalled()
    })
    expect(startInput(start).options).toMatchObject({ lossy_png: true })
  })

  it('offers the PNG option only when there is a PNG', async () => {
    openTool('images', 'compress-images')
    await screen.findByRole('heading', { name: 'Compress images' })
    expect(screen.queryByRole('switch')).toBeNull()

    await addImagesNamed('beach.jpg')
    expect(screen.queryByRole('switch')).toBeNull()
    expect(screen.getByRole('radio', { name: /Strong/ })).toBeTruthy()

    await addImagesNamed('logo.png')
    expect(screen.getByRole('switch', { name: 'Make PNG images even smaller' })).toBeTruthy()
    expect(screen.getByRole('radio', { name: /Strong/ })).toBeTruthy()
  })

  it('offers the level for PNG files alone only once they may lose colours', async () => {
    openTool('images', 'compress-images')
    await addImagesNamed('logo.png')
    expect(screen.queryByRole('radio', { name: /Strong/ })).toBeNull()

    fireEvent.click(screen.getByRole('switch', { name: 'Make PNG images even smaller' }))
    expect(screen.getByRole('radio', { name: /Strong/ })).toBeTruthy()
  })

  it('leaves out the pictures the engine cannot compress and says so on those files', async () => {
    vi.spyOn(api, 'pick_files').mockResolvedValue([
      '/home/you/Pictures/photo.heic',
      '/home/you/Pictures/scan.webp',
      '/home/you/Pictures/old.bmp',
      '/home/you/Pictures/beach.jpg',
      '/home/you/Pictures/logo.png',
    ])
    openTool('images', 'compress-images')
    fireEvent.click(await screen.findByRole('button', { name: 'Add images' }))
    await screen.findByText('photo.heic')

    expect(screen.getAllByText('Not supported yet. This format comes in a later version.')).toHaveLength(3)
    const start = mockStartJob('done')
    fireEvent.click(screen.getByRole('button', { name: 'Compress 2 images' }))

    await waitFor(() => {
      expect(start).toHaveBeenCalled()
    })
    expect(startInput(start).files).toEqual(['/home/you/Pictures/beach.jpg', '/home/you/Pictures/logo.png'])
  })

  it('shows the message of an image error code', async () => {
    openTool('images', 'compress-images')
    await addImages()

    mockStartJob('failed', { code: 'image-too-large', args: { name: 'beach.jpg' } })
    fireEvent.click(screen.getByRole('button', { name: /^Compress \d+ images$/ }))

    expect(
      await screen.findByText(
        'beach.jpg is too large for this tool. Choose an image with smaller dimensions, then try again.',
      ),
    ).toBeTruthy()
  })
})

describe('a finished job message can be closed', () => {
  it('closes the done and the failed messages with their Close button, and the job stays in the queue', async () => {
    const { router } = openTool('images', 'compress-images')
    await addImages()

    mockStartJob('done')
    fireEvent.click(screen.getByRole('button', { name: /^Compress \d+ images$/ }))
    expect(await screen.findByText(/^Done\./)).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(screen.queryByText(/^Done\./)).toBeNull()

    await addImages()
    mockStartJob('failed', { code: 'file-damaged', args: {} })
    fireEvent.click(screen.getByRole('button', { name: /^Compress \d+ images$/ }))
    expect(await screen.findByText('This job stopped')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(screen.queryByText('This job stopped')).toBeNull()

    await act(async () => {
      await router.navigate({ to: '/queue' })
    })
    await screen.findByRole('heading', { name: 'Queue' })
    expect(screen.getAllByRole('listitem').length).toBeGreaterThan(0)
  })
})
