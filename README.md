# Tax Calculator — Cloud Native DevOps Final Project

A static **Tax Calculator** web app, packaged with Docker and built/tested by a
Tekton pipeline.

Enter an income and a tax rate; the app computes the tax owed and displays it as a
currency amount.

## Contents

| Path                       | Purpose                                                |
| -------------------------- | ------------------------------------------------------ |
| `index.html`               | The Tax Calculator page                                |
| `style.css`                | Page styling                                           |
| `script.js`                | DOM wiring for the form                                |
| `taxCalculator.js`         | Tax calculation logic (unit tested)                    |
| `favicon.ico`              | Site icon                                              |
| `spec/taxCalculatorSpec.js`| Jasmine specs — seven specs for the calculation logic  |
| `spec/support/jasmine.json`| Jasmine configuration                                   |
| `Dockerfile`               | Builds the nginx image serving the app on port 8080    |
| `tasks.yaml`               | Tekton `Task` definitions (`npm-install`, `jasmine-tests`) |
| `tasks-build.yaml`         | Tekton `Task` definitions (`build-image`, `cleanup-workspace`) |
| `pipeline.yaml`            | Tekton `Pipeline` — `npminstall` → `tests` → `build`   |
| `run.yaml`                 | Tekton `PipelineRun` triggering the pipeline            |

## Running the unit tests

```bash
npm install
npx jasmine
```

Expected output:

```
Started
.......

7 specs, 0 failures
```

## Running the app with Docker

```bash
docker build -t tax-calculator:1.0 .
docker run -d --name tax-calculator -p 8080:8080 tax-calculator:1.0
curl http://localhost:8080/
```

The container serves the Tax Calculator on <http://localhost:8080>.

## Pushing the image to a registry

```bash
docker run -d --name local-registry -p 5000:5000 registry:2
docker tag tax-calculator:1.0 localhost:5000/tax-calculator:1.0
docker push localhost:5000/tax-calculator:1.0
```

## Tekton pipeline

`tasks.yaml` defines the `npm-install` and `jasmine-tests` tasks. `pipeline.yaml`
chains them into the `npminstall` → `tests` → `build` pipeline, and `run.yaml`
starts that pipeline as a `PipelineRun`.

```bash
kubectl apply -f tasks.yaml
kubectl apply -f tasks-build.yaml
kubectl apply -f pipeline.yaml
kubectl apply -f run.yaml
```

## Author

Wesley Lim — <corporate.brewtechsolutions@gmail.com>
GitHub: [brewtechsolutions](https://github.com/brewtechsolutions)
