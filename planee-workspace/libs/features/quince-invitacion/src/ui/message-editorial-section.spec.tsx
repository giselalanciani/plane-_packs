import { fireEvent, render, screen } from '@testing-library/react';

import { MessageEditorialSection } from './message-editorial-section';

class IntersectionObserverMock {
  disconnect() {
    return undefined;
  }

  observe() {
    return undefined;
  }

  unobserve() {
    return undefined;
  }
}

Object.defineProperty(window, 'IntersectionObserver', {
  writable: true,
  value: IntersectionObserverMock,
});

describe('MessageEditorialSection', () => {
  it('should render title and submit a new dedication', () => {
    const onMessageDraftChange = jest.fn();
    const onMessageSignatureChange = jest.fn();
    const onSubmit = jest.fn();

    render(
      <MessageEditorialSection
        honoreeName="Fran"
        guestMessages={[]}
        messageDraft="Mensaje inicial"
        messageSignature=""
        isMessageSubmitting={false}
        isMessageSent={false}
        onMessageDraftChange={onMessageDraftChange}
        onMessageSignatureChange={onMessageSignatureChange}
        onSubmit={onSubmit}
      />
    );

    expect(
      screen.getByRole('heading', { name: /Dejá tu dedicatoria para este día especial/i })
    ).toBeTruthy();
    expect(screen.getByText(/Podés escribirle unas palabras y firmar como quieras/i)).toBeTruthy();

    fireEvent.change(screen.getByLabelText(/Tu dedicatoria/i), {
      target: { value: 'Feliz noche' },
    });
    fireEvent.change(screen.getByLabelText(/Firma/i), {
      target: { value: 'Gise' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Enviar dedicatoria/i }));

    expect(onMessageDraftChange).toHaveBeenCalledWith('Feliz noche');
    expect(onMessageSignatureChange).toHaveBeenCalledWith('Gise');
    expect(onSubmit).toHaveBeenCalled();
  });

  it('should show validation feedback and avoid submit when dedication is empty', () => {
    const onSubmit = jest.fn();

    render(
      <MessageEditorialSection
        honoreeName="Fran"
        guestMessages={[]}
        messageDraft=""
        messageSignature=""
        isMessageSubmitting={false}
        isMessageSent={false}
        onMessageDraftChange={jest.fn()}
        onMessageSignatureChange={jest.fn()}
        onSubmit={onSubmit}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Enviar dedicatoria/i }));

    expect(screen.getByText(/Escribí una dedicatoria antes de enviarla/i)).toBeTruthy();
    expect(document.activeElement).toBe(screen.getByLabelText(/Tu dedicatoria/i));
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('should display success message when isMessageSent is true', () => {
    render(
      <MessageEditorialSection
        honoreeName="Fran"
        guestMessages={[]}
        messageDraft="Un mensaje"
        messageSignature=""
        isMessageSubmitting={false}
        isMessageSent={true}
        onMessageDraftChange={jest.fn()}
        onMessageSignatureChange={jest.fn()}
        onSubmit={jest.fn()}
      />
    );

    expect(screen.getByText(/Gracias por tu mensaje/i)).toBeTruthy();
  });

  it('should keep message form available when guest messages are provided', () => {
    const onSubmit = jest.fn();

    render(
      <MessageEditorialSection
        honoreeName="Fran"
        guestMessages={[
          {
            id: '1',
            nombre: 'Ana',
            mensaje: 'Feliz cumple Fran',
            aprobado: true,
          },
          {
            id: '2',
            nombre: 'Jose',
            mensaje: 'Mensaje pendiente',
            aprobado: false,
          },
        ]}
        messageDraft="Feliz cumple Fran"
        messageSignature=""
        isMessageSubmitting={false}
        isMessageSent={false}
        onMessageDraftChange={jest.fn()}
        onMessageSignatureChange={jest.fn()}
        onSubmit={onSubmit}
      />
    );

    fireEvent.change(screen.getByLabelText(/Tu dedicatoria/i), {
      target: { value: 'Feliz cumple Fran' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Enviar dedicatoria/i }));

    expect(onSubmit).toHaveBeenCalled();
  });
});