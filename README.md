# Misión 6: Sueña Volando

La práctica consiste en una aplicación web desarrollada con Next.js, llamada Sueña Volando,
que permite buscar vuelos, realizar reservas y consultar las reservas
realizadas, todo ello utilizando App Router para organizar las distintas páginas y una API propia para
obtener los vuelos y gestionar las reservas.

## Aplicación desplegada

La aplicación está disponible en:
https://pwcl6-vercel.vercel.app
(En Vercel serverless las reservas pueden perderse entre invocaciones, debido a que las modificaciones de los dataset se realizan unicamente en memoria)

## Cómo probarlo

Primero hay que entrar en la carpeta `mi-proyecto` e instalar las
dependencias, mediante npm install.
Después, se inicia el servidor de desarrollo mediante npm run dev.
A partir de ahí, se puede acceder a la aplicación desde:
http://localhost:3000
(En caso de que ese puerto no este ocupado)
Si ese puerto esta ocupa, hay que cambiar el APP_URL de .env.local y a partir de utilizar el nuevo puerto.

Posteriormente ya en la web, en la página de inicio o en la de vuelos (en esta ademas se imprimen todos los vuelos del dataset), se puede buscar un vuelo indicando el origen, el destino, la fecha de ida, la fecha de vuelta y el número de viajeros. Siendo la fecha de vuelta es opcional.

Después de realizar la búsqueda, aparecen los vuelos que cumplen los datos introducidos. Al seleccionar uno para "comprarlo", se pueden consultar sus detalles e introducir los datos del comprador para realizar la reserva.

Una vez realizada la compra, se puede acceder a Mis vuelos e introducir el nombre, los apellidos y el DNI para buscar la reserva.

Por último se puede acceder a la página About Us, donde aparece una historia (ficticia) de la compañía.

## Uso de IA

Para esta práctica se ha utilizado la IA (ChatGPT) para resolver dudas surgidas durante el desarrollo.

Prompts:

1. Cómo puedo crear una API en Next.js que permita obtener datos con GET y crear datos con POST.

La solución que me dio fue utilizar Route Handlers, creando archivos `route.js` dentro de la carpeta `app/api`.

En estos archivos se pueden crear funciones GET para obtener información y funciones POST para recibir datos y crear reservas. También se puede utilizar `NextResponse.json()` para devolver las respuestas en formato JSON.

2. Cómo puedo llamar a las funciones GET y POST para consultar y modificar los datos de los archivos `data.js`.

La solución que me dio fue utilizar `fetch()` para realizar peticiones a la API. Donde con GET se pueden obtener los vuelos y con POST se pueden enviar los datos del comprador para crear una reserva.

A partir de esta información, utilicé la API para añadir las reservas a un array y descontar las plazas correspondientes del vuelo al momento de reservar esas plazas.

Tambíen me indico que los cambios se realizan en memoria durante la ejecución, dnado así que no escriban automáticamente en los archivos `data.js`.

## Autopsia

Durante la práctica tuve que tomar varias decisiones sobre cómo guardar los datos y cómo organizar la búsqueda de vuelos.

1. Una de las decisiones fue si utilizar archivos `data.js` o JSON para guardar la información de los vuelos y las reservas.

La diferencia más importante es que con `data.js` la información modificada de los dataset mientras está en uso la web, se guarda en memoria y no modifica los arrays. Mientras que con JSON es información modificada, modifica el dataset de forma persistente. Y aunque JSON me permitia hacer que se pareciese más a una web real al modificar losd atos de forma permanente, finalmente decidí utilizar `data.js` porque me permite definir los datos como arrays de JavaScript e importarlos directamente desde la API.

Y porque esta opción simplifica la práctica y aunque me guarde la información en memoria, en caso de querer guardar los cambios de forma permanente con `data.js`, lo podría realizar escribiendo esa información en un almacenamiento persistente o utilizando una base de datos.

2. Otra decisión que tome fue cómo gestionar los viajes de ida y vuelta.

Inicialmente pense en permitir que el usuario eligiese entre solo ida o ida y vuelta y seleccionase cada vuelo por separado. Sin embargo, esto complicaba el proceso de búsqueda y compra.

Por ello, decidí utilizar un único formulario en el que la fecha de vuelta es opcional. Dando así que el usuario puede buscar indicando solo la ida o introduciendo también una fecha de vuelta.

Además para darle utilidad a esto en el dataset de vuelos algunos vuelos guardados únicamente tienen ida. Y aunque esta opción me permite simplificar el programa, a su vez me limita, debido a que el usuario no puede combinar libremente vuelos de ida y vuelta independientes.
